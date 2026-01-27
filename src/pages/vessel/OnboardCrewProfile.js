import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { User, ArrowLeft, FileText, Award, Calendar, Users, Shield, FileCheck } from 'lucide-react';

const OnboardCrewProfile = () => {
  const { crewId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [crew, setCrew] = useState(null);
  const [crewList, setCrewList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showList, setShowList] = useState(!crewId);

  useEffect(() => {
    if (crewId) {
      loadProfile();
      setShowList(false);
    } else {
      loadCrewList();
      setShowList(true);
    }
  }, [crewId]);

  const loadCrewList = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vessel/crew-list');
      setCrewList(response.data);
    } catch (error) {
      console.error('Load crew list error:', error);
      toast.error('Failed to load crew list');
    } finally {
      setLoading(false);
    }
  };

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/vessel/crew/${crewId}/profile`);
      setCrew(response.data);
    } catch (error) {
      console.error('Load profile error:', error);
      toast.error('Failed to load crew profile');
      navigate('/vessel/dashboard/crew-list');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !crew) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show crew list if no crewId
  if (showList || !crewId) {
    return (
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <Users className="h-6 w-6 mr-2" />
                Onboard Crew Profiles
              </h1>
              <p className="text-gray-600 mt-1">View profiles of all active onboard crew</p>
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
                        Nationality
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Sign-On Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {crewList.map((assignment) => (
                      <tr key={assignment._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          {assignment.crew?.fullName || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {assignment.crew?.rank || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {assignment.crew?.nationality || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {assignment.joiningDate
                            ? new Date(assignment.joiningDate).toLocaleDateString()
                            : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link
                            to={`/vessel/dashboard/onboard-profile/${assignment.crew?._id || assignment.crew}`}
                            className="text-primary-600 hover:text-primary-800 hover:underline"
                          >
                            View Profile
                          </Link>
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
  }

  if (!crew) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Crew profile not found</p>
          <Link
            to="/vessel/dashboard/onboard-profile"
            className="text-primary-600 hover:underline mt-4 inline-block"
          >
            Back to Crew List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/vessel/dashboard/onboard-profile"
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Crew List
        </Link>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-start space-x-4 mb-6">
            <div className="h-20 w-20 rounded-full bg-primary-100 flex items-center justify-center">
              <User className="h-10 w-10 text-primary-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{crew.fullName}</h1>
              <p className="text-gray-600">{crew.rank}</p>
              <p className="text-sm text-gray-500">{crew.nationality}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Personal Details
              </h2>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Email:</span> {crew.email}</p>
                <p><span className="font-medium">Phone:</span> {crew.phone}</p>
                <p><span className="font-medium">Date of Birth:</span> {crew.dateOfBirth ? new Date(crew.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
                <p><span className="font-medium">Availability Date:</span> {crew.availabilityDate ? new Date(crew.availabilityDate).toLocaleDateString() : 'N/A'}</p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Certificates
              </h2>
              <div className="space-y-2 text-sm">
                {crew.certifications?.cdc && (
                  <p>
                    <span className="font-medium">CDC:</span>{' '}
                    {crew.certifications.cdc.expiryDate
                      ? `Expires: ${new Date(crew.certifications.cdc.expiryDate).toLocaleDateString()}`
                      : 'N/A'}
                  </p>
                )}
                {crew.certifications?.stcw && (
                  <p>
                    <span className="font-medium">STCW:</span>{' '}
                    {crew.certifications.stcw.expiryDate
                      ? `Expires: ${new Date(crew.certifications.stcw.expiryDate).toLocaleDateString()}`
                      : 'N/A'}
                  </p>
                )}
                {crew.certifications?.medicalCertificate && (
                  <p>
                    <span className="font-medium">Medical:</span>{' '}
                    {crew.certifications.medicalCertificate.expiryDate
                      ? `Expires: ${new Date(crew.certifications.medicalCertificate.expiryDate).toLocaleDateString()}`
                      : 'N/A'}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Medical & Visa Status
              </h2>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Medical Status:</span>{' '}
                  {crew.certifications?.medicalCertificate?.expiryDate
                    ? new Date(crew.certifications.medicalCertificate.expiryDate) > new Date()
                      ? <span className="text-green-600">Valid</span>
                      : <span className="text-red-600">Expired</span>
                    : 'N/A'}
                </p>
                <p>
                  <span className="font-medium">Visa Status:</span>{' '}
                  {crew.documents?.visa?.url ? (
                    crew.documents.visa.expiryDate && new Date(crew.documents.visa.expiryDate) > new Date()
                      ? <span className="text-green-600">Valid</span>
                      : <span className="text-red-600">Expired/Not Available</span>
                  ) : 'Not Available'}
                </p>
                {crew.documents?.visa?.expiryDate && (
                  <p className="text-xs text-gray-500">
                    Visa Expires: {new Date(crew.documents.visa.expiryDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <FileCheck className="h-5 w-5 mr-2" />
                Assignment Validity
              </h2>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium">Status:</span>{' '}
                  <span className={`px-2 py-1 rounded text-xs ${
                    crew.assignmentStatus === 'Assigned' || crew.assignmentStatus === 'Active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {crew.assignmentStatus || 'Unassigned'}
                  </span>
                </p>
                {crew.currentVessel && (
                  <p>
                    <span className="font-medium">Current Vessel:</span>{' '}
                    {typeof crew.currentVessel === 'object' ? crew.currentVessel.name : 'N/A'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Documents
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {crew.documents?.passport?.url && (
                <a
                  href={crew.documents.passport.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-5 w-5 text-primary-600" />
                  <span className="text-sm">Passport</span>
                </a>
              )}
              {crew.documents?.cv?.url && (
                <a
                  href={crew.documents.cv.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-5 w-5 text-primary-600" />
                  <span className="text-sm">CV</span>
                </a>
              )}
              {crew.documents?.stcw?.url && (
                <a
                  href={crew.documents.stcw.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-5 w-5 text-primary-600" />
                  <span className="text-sm">STCW</span>
                </a>
              )}
              {crew.documents?.coc?.url && (
                <a
                  href={crew.documents.coc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-5 w-5 text-primary-600" />
                  <span className="text-sm">COC</span>
                </a>
              )}
              {crew.documents?.seamanBook?.url && (
                <a
                  href={crew.documents.seamanBook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-5 w-5 text-primary-600" />
                  <span className="text-sm">Seaman Book</span>
                </a>
              )}
              {crew.documents?.visa?.url && (
                <a
                  href={crew.documents.visa.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <FileText className="h-5 w-5 text-primary-600" />
                  <span className="text-sm">Visa</span>
                </a>
              )}
            </div>
            {(!crew.documents || Object.keys(crew.documents).length === 0) && (
              <p className="text-sm text-gray-500 mt-2">No documents available</p>
            )}
          </div>

          {crew.seaServiceRecords && crew.seaServiceRecords.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Sea Service Records
              </h2>
              <div className="space-y-2">
                {crew.seaServiceRecords.slice(0, 5).map((record, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-3 text-sm">
                    <p className="font-medium">{record.vesselName}</p>
                    <p className="text-gray-600">
                      {record.rank} | {record.fromDate ? new Date(record.fromDate).toLocaleDateString() : 'N/A'} -{' '}
                      {record.toDate ? new Date(record.toDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardCrewProfile;
