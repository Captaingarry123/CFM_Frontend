import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Download, FileText, Calendar, Users } from 'lucide-react';

const VesselPayslips = () => {
  const { user } = useAuth();
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    crew: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });
  const [crewList, setCrewList] = useState([]);

  useEffect(() => {
    loadPayslips();
    loadCrewList();
  }, [filters]);

  const loadCrewList = async () => {
    try {
      const response = await api.get('/vessel/crew-list');
      setCrewList(response.data.map(a => a.crew).filter(Boolean));
    } catch (error) {
      console.error('Load crew list error:', error);
    }
  };

  const loadPayslips = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vessel/payslips', {
        params: filters
      });
      setPayslips(response.data);
    } catch (error) {
      console.error('Load payslips error:', error);
      toast.error('Failed to load payslips');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (payslip) => {
    if (payslip.fileUrl) {
      window.open(payslip.fileUrl, '_blank');
    } else {
      toast.error('Payslip file not available');
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <Download className="h-6 w-6 mr-2" />
              Payslips
            </h1>
            <p className="text-gray-600 mt-1">Download crew payslips (PDF)</p>
          </div>

          {/* Filters */}
          <div className="mb-6 flex space-x-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Crew Member
              </label>
              <select
                value={filters.crew}
                onChange={(e) => setFilters({ ...filters, crew: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="">All Crew</option>
                {crewList.map((crew) => (
                  <option key={crew._id} value={crew._id}>
                    {crew.fullName} - {crew.rank}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Month
              </label>
              <select
                value={filters.month}
                onChange={(e) => setFilters({ ...filters, month: parseInt(e.target.value) })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                  <option key={month} value={month}>
                    {new Date(2000, month - 1).toLocaleString('default', { month: 'long' })}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year
              </label>
              <input
                type="number"
                value={filters.year}
                onChange={(e) => setFilters({ ...filters, year: parseInt(e.target.value) })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading payslips...</p>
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
                      Month
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Year
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {payslips.map((payslip) => (
                    <tr key={payslip._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {payslip.crew?.fullName || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(2000, payslip.month - 1).toLocaleString('default', { month: 'long' })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{payslip.year}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleDownload(payslip)}
                          className="flex items-center text-primary-600 hover:text-primary-800"
                        >
                          <Download className="h-5 w-5 mr-1" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {payslips.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>No payslips available for the selected filters</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VesselPayslips;
