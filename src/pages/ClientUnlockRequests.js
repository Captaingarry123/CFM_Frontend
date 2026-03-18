import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import {
  Unlock,
  CheckCircle,
  XCircle,
  Eye,
  Calendar,
  Ship,
  FileText,
  Package,
  Clock,
  User,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react';

const ClientUnlockRequests = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showEngineLogModal, setShowEngineLogModal] = useState(false);
  const [engineLogLoading, setEngineLogLoading] = useState(false);
  const [engineLogDetail, setEngineLogDetail] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    status: 'Approved',
    reviewComments: ''
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);

  // Filters
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });

  useEffect(() => {
    if (user) {
      fetchRequests();
    }
  }, [currentPage, filters, user]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: limit
      };
      if (filters.status) params.status = filters.status;

      const response = await api.get('/client/unlock-requests', { params });
      setRequests(response.data.requests || []);
      setTotal(response.data.pagination?.total || 0);
      setTotalPages(response.data.pagination?.pages || 1);
    } catch (error) {
      console.error('Fetch unlock requests error:', error);
      toast.error('Failed to load unlock requests');
    } finally {
      setLoading(false);
    }
  };

  const getDocumentTypeIcon = (type) => {
    switch (type) {
      case 'DailyCrewList':
        return <FileText className="h-4 w-4" />;
      case 'Timesheet':
        return <Clock className="h-4 w-4" />;
      case 'CrewReport':
        return <FileText className="h-4 w-4" />;
      case 'ProvisionsList':
        return <Package className="h-4 w-4" />;
      case 'EngineLog':
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      Pending: 'bg-yellow-100 text-yellow-800',
      ClientApproved: 'bg-blue-100 text-blue-800',
      AdminApproved: 'bg-green-100 text-green-800',
      Rejected: 'bg-red-100 text-red-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleReview = (request) => {
    setSelectedRequest(request);
    setReviewForm({
      reviewComments: ''
    });
    setShowReviewModal(true);
  };

  const handleSubmitReview = async () => {
    if (!selectedRequest) return;

    try {
      setLoading(true);
      await api.patch(`/client/unlock-requests/${selectedRequest._id}/approve`, {
        reviewComments: reviewForm.reviewComments
      });
      toast.success('Request approved successfully. Sent to admin for final approval.');
      setShowReviewModal(false);
      setSelectedRequest(null);
      fetchRequests();
    } catch (error) {
      console.error('Review error:', error);
      toast.error(error.response?.data?.message || 'Failed to approve request');
    } finally {
      setLoading(false);
    }
  };

  const handleViewEngineLog = async (request) => {
    if (!request?.documentId || request?.documentType !== 'EngineLog') {
      return;
    }
    try {
      setEngineLogLoading(true);
      setShowEngineLogModal(true);
      const { data } = await api.get(`/maintenance/engine-logs/${request.documentId}`);
      setEngineLogDetail(data);
    } catch (error) {
      setShowEngineLogModal(false);
      setEngineLogDetail(null);
      toast.error(error.response?.data?.message || 'Failed to load requested engine log');
    } finally {
      setEngineLogLoading(false);
    }
  };

  return (
    <PageLayout
      sidebarComponent={ClientSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center">
            <Unlock className="h-8 w-8 mr-3 text-primary-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Unlock Requests</h1>
              <p className="text-sm text-gray-600">View unlock requests from your vessels</p>
            </div>
          </div>
          <button
            onClick={fetchRequests}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      }
    >
      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by vessel, document type..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <select
              value={filters.status}
              onChange={(e) => {
                setFilters({ ...filters, status: e.target.value });
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="ClientApproved">Client Approved</option>
              <option value="AdminApproved">Admin Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-12">
            <Unlock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600">No unlock requests found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Document
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Vessel
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Requested By
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Reason
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Requested At
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {requests
                    .filter((req) => {
                      if (filters.search) {
                        const search = filters.search.toLowerCase();
                        return (
                          req.vessel?.name?.toLowerCase().includes(search) ||
                          req.documentType?.toLowerCase().includes(search) ||
                          req.requestedBy?.fullName?.toLowerCase().includes(search)
                        );
                      }
                      return true;
                    })
                    .map((request) => (
                      <tr key={request._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getDocumentTypeIcon(request.documentType)}
                            <span className="ml-2 text-sm font-medium text-gray-900">
                              {request.documentType}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Ship className="h-4 w-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">
                              {request.vessel?.name || 'N/A'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <User className="h-4 w-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-900">
                              {request.requestedBy?.fullName || 'N/A'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-900 line-clamp-2 max-w-xs">
                            {request.reason || 'N/A'}
                          </p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(
                              request.status
                            )}`}
                          >
                            {request.status === 'ClientApproved' ? 'Client Approved' : 
                             request.status === 'AdminApproved' ? 'Admin Approved' : 
                             request.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(request.createdAt)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setSelectedRequest(request);
                                setShowDetailModal(true);
                              }}
                              className="text-primary-600 hover:text-primary-900 flex items-center"
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </button>
                            {request.status === 'Pending' && (
                              <button
                                onClick={() => handleReview(request)}
                                className="text-green-600 hover:text-green-900 flex items-center"
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve
                              </button>
                            )}
                            {request.documentType === 'EngineLog' && (
                              <button
                                onClick={() => handleViewEngineLog(request)}
                                className="text-indigo-600 hover:text-indigo-900 flex items-center"
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Log
                              </button>
                            )}
                            {request.status === 'ClientApproved' && (
                              <span className="text-sm text-blue-600">Sent to Admin</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing <span className="font-medium">{(currentPage - 1) * limit + 1}</span> to{' '}
                      <span className="font-medium">
                        {Math.min(currentPage * limit, total)}
                      </span>{' '}
                      of <span className="font-medium">{total}</span> results
                    </p>
                  </div>
                  <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                      >
                        Previous
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(
                          (page) =>
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 1 && page <= currentPage + 1)
                        )
                        .map((page, idx, arr) => (
                          <React.Fragment key={page}>
                            {idx > 0 && arr[idx - 1] !== page - 1 && (
                              <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                                ...
                              </span>
                            )}
                            <button
                              onClick={() => setCurrentPage(page)}
                              className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                currentPage === page
                                  ? 'z-10 bg-primary-50 border-primary-500 text-primary-600'
                                  : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                              }`}
                            >
                              {page}
                            </button>
                          </React.Fragment>
                        ))}
                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                      >
                        Next
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Unlock Request Details</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700">Document Type</p>
                <p className="text-sm text-gray-900">{selectedRequest.documentType}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Vessel</p>
                <p className="text-sm text-gray-900">{selectedRequest.vessel?.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Requested By</p>
                <p className="text-sm text-gray-900">
                  {selectedRequest.requestedBy?.fullName || 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Reason</p>
                <p className="text-sm text-gray-900">{selectedRequest.reason}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Status</p>
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(
                    selectedRequest.status
                  )}`}
                >
                  {selectedRequest.status}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Requested At</p>
                <p className="text-sm text-gray-900">{formatDate(selectedRequest.createdAt)}</p>
              </div>
              {selectedRequest.documentType === 'EngineLog' && (
                <div>
                  <button
                    onClick={() => handleViewEngineLog(selectedRequest)}
                    className="px-3 py-1.5 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    View Requested Log
                  </button>
                </div>
              )}
              {selectedRequest.reviewedBy && (
                <>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Reviewed By</p>
                    <p className="text-sm text-gray-900">
                      {selectedRequest.reviewedBy?.fullName || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Reviewed At</p>
                    <p className="text-sm text-gray-900">
                      {formatDate(selectedRequest.reviewedAt)}
                    </p>
                  </div>
                  {selectedRequest.reviewComments && (
                    <div>
                      <p className="text-sm font-medium text-gray-700">Review Comments</p>
                      <p className="text-sm text-gray-900">
                        {selectedRequest.reviewComments}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="mt-6">
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedRequest(null);
                }}
                className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showEngineLogModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Engine & Deck Log Preview</h2>
              <button
                onClick={() => {
                  setShowEngineLogModal(false);
                  setEngineLogDetail(null);
                }}
                className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
            {engineLogLoading ? (
              <p className="text-sm text-gray-600">Loading requested log...</p>
            ) : !engineLogDetail ? (
              <p className="text-sm text-gray-600">No log data found.</p>
            ) : (
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <p><span className="font-semibold">Date:</span> {engineLogDetail.logDate ? new Date(engineLogDetail.logDate).toLocaleDateString() : '—'}</p>
                  <p><span className="font-semibold">Running Hours:</span> {engineLogDetail.runningHours ?? '—'}</p>
                  <p><span className="font-semibold">Oil Pressure:</span> {engineLogDetail.oilPressure ?? '—'}</p>
                  <p><span className="font-semibold">Exhaust Temp:</span> {engineLogDetail.exhaustTemp ?? '—'}</p>
                  <p><span className="font-semibold">Cooling Temp:</span> {engineLogDetail.coolingWaterTemp ?? '—'}</p>
                  <p><span className="font-semibold">Fuel Consumption:</span> {engineLogDetail.fuelConsumption ?? '—'}</p>
                </div>
                <div className="rounded-lg border border-gray-200 p-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Remarks / Notes</p>
                  <p>{engineLogDetail.notes || engineLogDetail.remarks || engineLogDetail.tab7Remarks?.generalRemarks || '—'}</p>
                </div>
                <div className="rounded-lg border border-gray-200 p-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Tab 8 Voyage Watches</p>
                  <p>{Array.isArray(engineLogDetail.tab8VoyageLog?.watchEntries) ? `${engineLogDetail.tab8VoyageLog.watchEntries.length} entries` : '—'}</p>
                </div>
                <div className="rounded-lg border border-gray-200 p-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Tab 9 Activity Plan</p>
                  <p>{engineLogDetail.tab9ActivityPlan?.activityPlanStatus?.vesselStatus || '—'}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Approve Modal */}
      {showReviewModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Approve Unlock Request</h2>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">
                <strong>Document:</strong> {selectedRequest.documentType}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Vessel:</strong> {selectedRequest.vessel?.name || 'N/A'}
              </p>
              <p className="text-sm text-gray-600 mb-2">
                <strong>Requested By:</strong> {selectedRequest.requestedBy?.fullName || 'N/A'}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <strong>Reason:</strong> {selectedRequest.reason}
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> After your approval, this request will be sent to admin for final approval.
                </p>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments (Optional)
              </label>
              <textarea
                value={reviewForm.reviewComments}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, reviewComments: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                rows="3"
                placeholder="Add comments..."
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowReviewModal(false);
                  setSelectedRequest(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReview}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Approve & Send to Admin'}
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default ClientUnlockRequests;
