import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Download, FileText, Calendar, Users } from 'lucide-react';
import './DailyCrewList.css';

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
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
      <div className="max-w-[1600px] mx-auto">
        {/* Premium Header */}
        <div className="premium-vessel-header mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="header-title-section">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                  <Download className="h-7 w-7 text-sky-400" />
                </div>
                <h1 className="text-white">PAYSLIPS</h1>
              </div>
              <p className="text-slate-400 font-medium">Download crew payslips (PDF)</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
          {/* Filters */}
          <div className="p-5 border-b border-slate-100 bg-slate-50/80">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                  Crew Member
                </label>
                <select
                  value={filters.crew}
                  onChange={(e) => setFilters({ ...filters, crew: e.target.value })}
                  className="premium-input"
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
                <label className="block text-[11px] font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                  Month
                </label>
                <select
                  value={filters.month}
                  onChange={(e) => setFilters({ ...filters, month: parseInt(e.target.value) })}
                  className="premium-input"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                    <option key={month} value={month}>
                      {new Date(2000, month - 1).toLocaleString('default', { month: 'long' })}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1 uppercase tracking-wide">
                  Year
                </label>
                <input
                  type="number"
                  value={filters.year}
                  onChange={(e) => setFilters({ ...filters, year: parseInt(e.target.value) })}
                  className="premium-input"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
              <p className="mt-4 text-gray-600 font-medium">Loading payslips...</p>
            </div>
          ) : (
            <div className="overflow-x-auto p-5">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Crew Member
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Month
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Year
                    </th>
                    <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {payslips.map((payslip) => (
                    <tr key={payslip._id} className="hover:bg-slate-50/80">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                        {payslip.crew?.fullName || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {new Date(2000, payslip.month - 1).toLocaleString('default', {
                          month: 'long'
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {payslip.year}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleDownload(payslip)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {payslips.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="font-medium">No payslips available for the selected filters</p>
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
