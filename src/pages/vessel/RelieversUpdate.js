import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Users, Calendar, ArrowRight } from 'lucide-react';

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
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Users className="h-6 w-6 mr-2" />
              Relievers Update
            </h1>
            <p className="text-gray-600 mt-1">View assigned reliever crew and replacement mapping</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading relievers...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {relievers.map((assignment) => (
                <div
                  key={assignment._id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Replacement Mapping */}
                      <div className="mb-3 p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold text-gray-900">
                            {assignment.crew?.fullName || 'N/A'}
                          </h3>
                          <span className="text-sm text-gray-500">
                            ({assignment.crew?.rank || 'N/A'})
                          </span>
                          <span className="text-xs text-gray-400">is being replaced by</span>
                        </div>
                        {assignment.relieverName ? (
                          <div className="flex items-center space-x-2 text-sm font-medium text-blue-700">
                            <ArrowRight className="h-4 w-4" />
                            <span>{assignment.relieverName}</span>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-500 italic">
                            Reliever not yet assigned
                          </div>
                        )}
                      </div>

                      {/* Dates and Details */}
                      <div className="grid grid-cols-2 gap-4 mb-2">
                        {assignment.signOffDate && (
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <div>
                              <span className="font-medium">Sign-Off Date: </span>
                              <span>{new Date(assignment.signOffDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        )}
                        {assignment.joiningDate && (
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <div>
                              <span className="font-medium">Expected Joining Date: </span>
                              <span className="text-green-700 font-semibold">
                                {new Date(assignment.joiningDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Office Remarks */}
                      {(assignment.joiningNotes || assignment.signOffNote) && (
                        <div className="mt-3 p-2 bg-gray-50 rounded border-l-4 border-primary-500">
                          <p className="text-xs font-semibold text-gray-700 mb-1">Office Remarks:</p>
                          {assignment.joiningNotes && (
                            <p className="text-sm text-gray-600">{assignment.joiningNotes}</p>
                          )}
                          {assignment.signOffNote && (
                            <p className="text-sm text-gray-600 mt-1">{assignment.signOffNote}</p>
                          )}
                        </div>
                      )}

                      {/* Sign-Off Reason */}
                      {assignment.signOffReason && (
                        <p className="text-sm text-gray-600 mt-2">
                          <span className="font-medium">Sign-Off Reason: </span>
                          {assignment.signOffReason}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {relievers.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>No relievers assigned yet</p>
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
