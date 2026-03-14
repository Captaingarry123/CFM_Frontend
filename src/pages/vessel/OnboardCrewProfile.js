import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { User, ArrowLeft, FileText, Award, Calendar, Users, Shield, FileCheck } from 'lucide-react';
import './DailyCrewList.css';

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
                  <h1 className="text-white">ONBOARD CREW PROFILES</h1>
                </div>
                <p className="text-slate-400 font-medium">
                  View profiles of all active onboard crew
                </p>
              </div>
            </div>
          </div>

          {/* List Card */}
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
                        Nationality
                      </th>
                      <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Sign-On Date
                      </th>
                      <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {crewList.map((assignment) => (
                      <tr key={assignment._id} className="hover:bg-slate-50/80">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                          {assignment.crew?.fullName || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {assignment.crew?.rank || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {assignment.crew?.nationality || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {assignment.joiningDate
                            ? new Date(assignment.joiningDate).toLocaleDateString()
                            : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link
                            to={`/vessel/dashboard/onboard-profile/${assignment.crew?._id || assignment.crew}`}
                            className="text-xs font-semibold text-sky-600 hover:text-sky-700 hover:underline"
                          >
                            View Profile
                          </Link>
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
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-4">
          <Link
            to="/vessel/dashboard/onboard-profile"
            className="inline-flex items-center text-slate-500 hover:text-slate-800 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Crew List
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
            <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center shadow-inner">
              <User className="h-10 w-10 text-sky-500" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {crew.fullName}
              </h1>
              <p className="text-sm font-semibold text-slate-600">
                {crew.rank || 'Rank N/A'}
              </p>
              <p className="text-xs text-slate-500 mt-1">{crew.nationality || 'Nationality N/A'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <User className="h-4 w-4 text-sky-500" />
                Personal Details
              </h2>
              <div className="space-y-2 text-sm text-slate-700">
                <p>
                  <span className="font-semibold text-slate-900">Email:</span>{' '}
                  {crew.email || 'N/A'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Phone:</span>{' '}
                  {crew.phone || 'N/A'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Date of Birth:</span>{' '}
                  {crew.dateOfBirth ? new Date(crew.dateOfBirth).toLocaleDateString() : 'N/A'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Availability Date:</span>{' '}
                  {crew.availabilityDate
                    ? new Date(crew.availabilityDate).toLocaleDateString()
                    : 'N/A'}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-500" />
                Certificates
              </h2>
              <div className="space-y-2 text-sm text-slate-700">
                {crew.certifications?.cdc && (
                  <p>
                    <span className="font-semibold text-slate-900">CDC:</span>{' '}
                    {crew.certifications.cdc.expiryDate
                      ? `Expires: ${new Date(
                          crew.certifications.cdc.expiryDate
                        ).toLocaleDateString()}`
                      : 'N/A'}
                  </p>
                )}
                {crew.certifications?.stcw && (
                  <p>
                    <span className="font-semibold text-slate-900">STCW:</span>{' '}
                    {crew.certifications.stcw.expiryDate
                      ? `Expires: ${new Date(
                          crew.certifications.stcw.expiryDate
                        ).toLocaleDateString()}`
                      : 'N/A'}
                  </p>
                )}
                {crew.certifications?.medicalCertificate && (
                  <p>
                    <span className="font-semibold text-slate-900">Medical:</span>{' '}
                    {crew.certifications.medicalCertificate.expiryDate
                      ? `Expires: ${new Date(
                          crew.certifications.medicalCertificate.expiryDate
                        ).toLocaleDateString()}`
                      : 'N/A'}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Shield className="h-4 w-4 text-rose-500" />
                Medical & Visa Status
              </h2>
              <div className="space-y-2 text-sm text-slate-700">
                <p>
                  <span className="font-semibold text-slate-900">Medical Status:</span>{' '}
                  {crew.certifications?.medicalCertificate?.expiryDate
                    ? new Date(crew.certifications.medicalCertificate.expiryDate) > new Date()
                      ? <span className="text-emerald-600 font-semibold">Valid</span>
                      : <span className="text-rose-600 font-semibold">Expired</span>
                    : 'N/A'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">Visa Status:</span>{' '}
                  {crew.documents?.visa?.url ? (
                    crew.documents.visa.expiryDate &&
                    new Date(crew.documents.visa.expiryDate) > new Date() ? (
                      <span className="text-emerald-600 font-semibold">Valid</span>
                    ) : (
                      <span className="text-rose-600 font-semibold">Expired/Not Available</span>
                    )
                  ) : (
                    'Not Available'
                  )}
                </p>
                {crew.documents?.visa?.expiryDate && (
                  <p className="text-xs text-slate-500">
                    Visa Expires:{' '}
                    {new Date(crew.documents.visa.expiryDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-indigo-500" />
                Assignment Validity
              </h2>
              <div className="space-y-2 text-sm text-slate-700">
                <p>
                  <span className="font-semibold text-slate-900">Status:</span>{' '}
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      crew.assignmentStatus === 'Assigned' ||
                      crew.assignmentStatus === 'Active'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-slate-50 text-slate-600'
                    }`}
                  >
                    {crew.assignmentStatus || 'Unassigned'}
                  </span>
                </p>
                {crew.currentVessel && (
                  <p>
                    <span className="font-semibold text-slate-900">Current Vessel:</span>{' '}
                    {typeof crew.currentVessel === 'object'
                      ? crew.currentVessel.name
                      : 'N/A'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-sky-500" />
              Documents
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {crew.documents?.passport?.url && (
                <a
                  href={crew.documents.passport.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-800">Passport</span>
                </a>
              )}
              {crew.documents?.cv?.url && (
                <a
                  href={crew.documents.cv.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-800">CV</span>
                </a>
              )}
              {crew.documents?.stcw?.url && (
                <a
                  href={crew.documents.stcw.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-800">STCW</span>
                </a>
              )}
              {crew.documents?.coc?.url && (
                <a
                  href={crew.documents.coc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-800">COC</span>
                </a>
              )}
              {crew.documents?.seamanBook?.url && (
                <a
                  href={crew.documents.seamanBook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-800">Seaman Book</span>
                </a>
              )}
              {crew.documents?.visa?.url && (
                <a
                  href={crew.documents.visa.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-sky-500" />
                  <span className="text-sm font-medium text-slate-800">Visa</span>
                </a>
              )}
            </div>
            {(!crew.documents || Object.keys(crew.documents).length === 0) && (
              <p className="text-sm text-slate-500 mt-2">No documents available</p>
            )}
          </div>

          {crew.seaServiceRecords && crew.seaServiceRecords.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-sky-500" />
                Sea Service Records
              </h2>
              <div className="space-y-2">
                {crew.seaServiceRecords.slice(0, 5).map((record, index) => (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-xl p-3 text-sm bg-slate-50/70"
                  >
                    <p className="font-semibold text-slate-900">{record.vesselName}</p>
                    <p className="text-slate-600">
                      {record.rank} |{' '}
                      {record.fromDate
                        ? new Date(record.fromDate).toLocaleDateString()
                        : 'N/A'}{' '}
                      -{' '}
                      {record.toDate
                        ? new Date(record.toDate).toLocaleDateString()
                        : 'N/A'}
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
