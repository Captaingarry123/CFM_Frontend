import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { FileText, Upload, Lock, AlertCircle, AlertTriangle, Unlock } from 'lucide-react';

const CrewReports = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [reportType, setReportType] = useState('Appraisal');
  const [formData, setFormData] = useState({
    crew: '',
    appraisalDate: '',
    incidentDate: '',
    accidentDate: '',
    crewInvolved: [],
    affectedCrew: [],
    remarks: '',
    reportFile: null,
    supportingDocuments: []
  });
  const [crewList, setCrewList] = useState([]);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [unlockReason, setUnlockReason] = useState('');

  useEffect(() => {
    loadReports();
    loadCrewList();
  }, []);

  const loadCrewList = async () => {
    try {
      const response = await api.get('/vessel/crew-list');
      setCrewList(response.data.map(a => a.crew).filter(Boolean));
    } catch (error) {
      console.error('Load crew list error:', error);
    }
  };

  const loadReports = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vessel/crew-reports');
      setReports(response.data);
    } catch (error) {
      console.error('Load reports error:', error);
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e, type) => {
    if (type === 'reportFile') {
      setFormData({ ...formData, reportFile: e.target.files[0] });
    } else if (type === 'supportingDocuments') {
      setFormData({
        ...formData,
        supportingDocuments: Array.from(e.target.files)
      });
    } else if (type === 'evidence') {
      setFormData({
        ...formData,
        supportingDocuments: Array.from(e.target.files) // Use same field for evidence
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formDataToSend = new FormData();
      
      if (reportType === 'Appraisal') {
        formDataToSend.append('crew', formData.crew);
        formDataToSend.append('appraisalDate', formData.appraisalDate);
        formDataToSend.append('remarks', formData.remarks);
        formDataToSend.append('reportFile', formData.reportFile);
        
        await api.post('/vessel/crew-reports/appraisal', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else if (reportType === 'Incident') {
        formDataToSend.append('incidentDate', formData.incidentDate);
        formDataToSend.append('crewInvolved', JSON.stringify(formData.crewInvolved));
        formDataToSend.append('reportFile', formData.reportFile);
        formData.reportFile && formDataToSend.append('reportFile', formData.reportFile);
        formData.supportingDocuments.forEach((file, index) => {
          formDataToSend.append('supportingDocuments', file);
        });
        
        await api.post('/vessel/crew-reports/incident', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else if (reportType === 'Accident') {
        formDataToSend.append('accidentDate', formData.accidentDate);
        formDataToSend.append('affectedCrew', JSON.stringify(formData.affectedCrew));
        formDataToSend.append('reportFile', formData.reportFile);
        formData.supportingDocuments.forEach((file, index) => {
          formDataToSend.append('evidence', file);
        });
        
        await api.post('/vessel/crew-reports/accident', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      toast.success(`${reportType} report submitted successfully`);
      setShowModal(false);
      resetForm();
      loadReports();
    } catch (error) {
      console.error('Submit error:', error);
      toast.error(`Failed to submit ${reportType} report`);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      crew: '',
      appraisalDate: '',
      incidentDate: '',
      accidentDate: '',
      crewInvolved: [],
      affectedCrew: [],
      remarks: '',
      reportFile: null,
      supportingDocuments: []
    });
  };

  const getReportIcon = (type) => {
    switch (type) {
      case 'Appraisal':
        return <FileText className="h-5 w-5" />;
      case 'Incident':
        return <AlertCircle className="h-5 w-5" />;
      case 'Accident':
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const handleUnlockRequest = async () => {
    if (!unlockReason.trim()) {
      toast.error('Please provide a reason for unlock request');
      return;
    }
    if (!selectedReport) {
      toast.error('No report selected');
      return;
    }
    try {
      setLoading(true);
      await api.post('/vessel/unlock-request', {
        documentType: 'CrewReport',
        documentId: selectedReport._id,
        reason: unlockReason
      });
      
      toast.success('Unlock request submitted successfully');
      setShowUnlockModal(false);
      setSelectedReport(null);
      setUnlockReason('');
    } catch (error) {
      console.error('Unlock request error:', error);
      toast.error('Failed to submit unlock request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <FileText className="h-6 w-6 mr-2" />
                Crew Reports
              </h1>
              <p className="text-gray-600 mt-1">Submit appraisal, incident, and accident reports</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              <Upload className="h-5 w-5 mr-2" />
              Submit Report
            </button>
          </div>

          <div className="mb-4 flex space-x-2">
            {['Appraisal', 'Incident', 'Accident'].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setReportType(type);
                  loadReports();
                }}
                className={`px-4 py-2 rounded-lg ${
                  reportType === type
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {loading && reports.length === 0 ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading reports...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reports
                .filter((r) => r.reportType === reportType)
                .map((report) => (
                  <div
                    key={report._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getReportIcon(report.reportType)}
                          <h3 className="font-semibold text-gray-900">{report.reportType} Report</h3>
                          {report.isLocked && (
                            <span className="flex items-center text-red-600 text-sm">
                              <Lock className="h-4 w-4 mr-1" />
                              Locked
                            </span>
                          )}
                        </div>
                        {report.reportType === 'Appraisal' && report.appraisal && (
                          <div className="text-sm text-gray-600">
                            <p>Crew: {report.appraisal.crew?.fullName || 'N/A'}</p>
                            <p>Date: {new Date(report.appraisal.appraisalDate).toLocaleDateString()}</p>
                            {report.appraisal.remarks && <p>Remarks: {report.appraisal.remarks}</p>}
                          </div>
                        )}
                        {(report.reportType === 'Incident' || report.reportType === 'Accident') && (
                          <div className="text-sm text-gray-600">
                            <p>
                              Date:{' '}
                              {new Date(
                                report.incident?.incidentDate || report.accident?.accidentDate
                              ).toLocaleDateString()}
                            </p>
                            <p>
                              Crew Involved:{' '}
                              {(report.incident?.crewInvolved || report.accident?.affectedCrew || [])
                                .map((c) => c.fullName)
                                .join(', ') || 'N/A'}
                            </p>
                          </div>
                        )}
                        <p className="text-xs text-gray-500 mt-2">
                          Submitted: {new Date(report.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {report.reportType === 'Appraisal' && report.appraisal?.reportFile?.url && (
                          <a
                            href={report.appraisal.reportFile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:underline text-sm"
                          >
                            View Report
                          </a>
                        )}
                        {(report.incident?.reportFile?.url || report.accident?.reportFile?.url) && (
                          <a
                            href={report.incident?.reportFile?.url || report.accident?.reportFile?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:underline text-sm"
                          >
                            View Report
                          </a>
                        )}
                        {report.isLocked && (
                          <button
                            onClick={() => {
                              setSelectedReport(report);
                              setShowUnlockModal(true);
                            }}
                            className="flex items-center px-3 py-1.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm"
                          >
                            <Unlock className="h-4 w-4 mr-1" />
                            Request Unlock
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              {reports.filter((r) => r.reportType === reportType).length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>No {reportType.toLowerCase()} reports submitted yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Submit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Submit {reportType} Report</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                {reportType === 'Appraisal' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Crew Member *
                      </label>
                      <select
                        value={formData.crew}
                        onChange={(e) => setFormData({ ...formData, crew: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      >
                        <option value="">Select crew member</option>
                        {crewList.map((crew) => (
                          <option key={crew._id} value={crew._id}>
                            {crew.fullName} - {crew.rank}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Appraisal Date *
                      </label>
                      <input
                        type="date"
                        value={formData.appraisalDate}
                        onChange={(e) =>
                          setFormData({ ...formData, appraisalDate: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Remarks
                      </label>
                      <textarea
                        value={formData.remarks}
                        onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        rows="3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Report File (PDF) *
                      </label>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileChange(e, 'reportFile')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                  </>
                )}

                {reportType === 'Incident' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Incident Date *
                      </label>
                      <input
                        type="date"
                        value={formData.incidentDate}
                        onChange={(e) =>
                          setFormData({ ...formData, incidentDate: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Crew Involved *
                      </label>
                      <select
                        multiple
                        value={formData.crewInvolved}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            crewInvolved: Array.from(e.target.selectedOptions, (opt) => opt.value)
                          })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      >
                        {crewList.map((crew) => (
                          <option key={crew._id} value={crew._id}>
                            {crew.fullName} - {crew.rank}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 mt-1">
                        Hold Ctrl/Cmd to select multiple
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Report File (PDF) *
                      </label>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileChange(e, 'reportFile')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Supporting Documents (Photos/Docs)
                      </label>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(e, 'supportingDocuments')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      />
                    </div>
                  </>
                )}

                {reportType === 'Accident' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Accident Date *
                      </label>
                      <input
                        type="date"
                        value={formData.accidentDate}
                        onChange={(e) =>
                          setFormData({ ...formData, accidentDate: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Affected Crew *
                      </label>
                      <select
                        multiple
                        value={formData.affectedCrew}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            affectedCrew: Array.from(e.target.selectedOptions, (opt) => opt.value)
                          })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      >
                        {crewList.map((crew) => (
                          <option key={crew._id} value={crew._id}>
                            {crew.fullName} - {crew.rank}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 mt-1">
                        Hold Ctrl/Cmd to select multiple
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Report File (PDF) *
                      </label>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileChange(e, 'reportFile')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Evidence (Photos/Docs)
                      </label>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(e, 'evidence')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      />
                    </div>
                  </>
                )}
              </div>
              <div className="mt-6 flex space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit & Lock'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Unlock Request Modal */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Request Unlock</h2>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for unlocking this crew report. The request will be sent to the office for review.
            </p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason *
              </label>
              <textarea
                value={unlockReason}
                onChange={(e) => setUnlockReason(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                rows="4"
                placeholder="Enter reason for unlock request..."
                required
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowUnlockModal(false);
                  setSelectedReport(null);
                  setUnlockReason('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUnlockRequest}
                disabled={loading || !unlockReason.trim()}
                className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrewReports;
