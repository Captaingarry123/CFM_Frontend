import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, CheckCircle, Clock, XCircle, AlertCircle, User, Calendar, MapPin, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../utils/api';

const TrackApplication = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [crewId, setCrewId] = useState(searchParams.get('crewId') || '');
  const [loading, setLoading] = useState(false);
  const [crewData, setCrewData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If crewId is in URL, fetch data automatically
    if (crewId) {
      handleTrack();
    }
  }, []);

  const handleTrack = async () => {
    if (!crewId.trim()) {
      toast.error('Please enter your Crew ID');
      return;
    }

    setLoading(true);
    setError(null);
    setCrewData(null);

    try {
      const response = await api.get(`/crew/track/${crewId.trim()}`);
      setCrewData(response.data.crew);
      toast.success('Application found!');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Crew application not found. Please check your Crew ID.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-8 w-8 text-green-500" />;
      case 'pending':
        return <Clock className="h-8 w-8 text-yellow-500" />;
      case 'rejected':
        return <XCircle className="h-8 w-8 text-red-500" />;
      case 'missing_docs':
        return <AlertCircle className="h-8 w-8 text-orange-500" />;
      default:
        return <Clock className="h-8 w-8 text-gray-500" />;
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Track Your Application</h1>
          <p className="text-gray-600">Enter your Crew ID to check your application status</p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="crewId" className="block text-sm font-medium text-gray-700 mb-2">
                Crew ID
              </label>
              <input
                id="crewId"
                type="text"
                value={crewId}
                onChange={(e) => setCrewId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                placeholder="Enter your Crew ID"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleTrack}
                disabled={loading}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    <span>Track</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-500" />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Application Details */}
        {crewData && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Status Header */}
            <div 
              className="px-6 py-8 text-center"
              style={{ backgroundColor: `${crewData.statusColor}15` }}
            >
              <div className="flex justify-center mb-4">
                {getStatusIcon(crewData.status)}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {crewData.statusLabel}
              </h2>
              <p className="text-gray-600">{crewData.statusDescription}</p>
            </div>

            {/* Application Information */}
            <div className="px-6 py-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="text-base font-medium text-gray-900">{crewData.fullName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Briefcase className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Rank</p>
                    <p className="text-base font-medium text-gray-900">{crewData.rank}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <MapPin className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Nationality</p>
                    <p className="text-base font-medium text-gray-900">{crewData.nationality}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Availability Date</p>
                    <p className="text-base font-medium text-gray-900">
                      {formatDate(crewData.availabilityDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Application Submitted</p>
                    <p className="text-base font-medium text-gray-900">
                      {formatDate(crewData.submittedAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Search className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Crew ID</p>
                    <p className="text-base font-medium text-gray-900 font-mono">{crewData.crewId}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                If you have any questions about your application, please contact us at{' '}
                <a href="mailto:hello@charterfleetmarine.com.au" className="text-blue-600 hover:underline">
                  hello@charterfleetmarine.com.au
                </a>
              </p>
            </div>
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackApplication;


