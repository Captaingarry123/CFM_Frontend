import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import { FileText, Download, ChevronLeft, Calendar, FileSpreadsheet } from 'lucide-react';
import { Button } from '../../components/common';
import toast from 'react-hot-toast';
import './maintenance.css';

const REPORT_OPTIONS = [
    { value: 'WorkOrders', label: 'Work Orders Summary' },
    { value: 'EngineLogs', label: 'Engine Performance Logs' },
    { value: 'Incidents', label: 'Safety Incident Logs' },
    { value: 'Compliance', label: 'Certification Audit' }
];

const ReportsDownload = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const navigate = useNavigate();
    const [generating, setGenerating] = useState(false);

    const [filters, setFilters] = useState({
        vesselId: 'all',
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        reportType: 'WorkOrders'
    });

    const handleDownload = async (format) => {
        try {
            setGenerating(true);
            const response = await api.get(`/maintenance/fleet-reports/download`, {
                params: { ...filters, format },
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `FleetReport_${filters.reportType}_${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'xlsx' : 'pdf'}`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            toast.success('Report generated successfully');
        } catch (error) {
            toast.error('Failed to generate report');
        } finally {
            setGenerating(false);
        }
    };

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mr-2 shrink-0">
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <FileText className="h-7 w-7 mr-3 text-blue-500 shrink-0" />
                    <h1 className="reports-page-title">
                        Fleet Reports Center
                    </h1>
                </div>
            }
        >
            <div className="maintenance-hub max-w-4xl space-y-6">
                <p className="reports-page-subtitle">Generate global maintenance & safety reports</p>

                <div className="reports-config-card">
                    <h2 className="reports-config-heading">Report Configuration</h2>
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="reports-form-label">Report Type</label>
                                <select
                                    className="reports-select"
                                    value={filters.reportType}
                                    onChange={(e) => setFilters({ ...filters, reportType: e.target.value })}
                                >
                                    {REPORT_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="reports-form-label">Vessel Scope</label>
                                <select
                                    className="reports-select"
                                    value={filters.vesselId}
                                    onChange={(e) => setFilters({ ...filters, vesselId: e.target.value })}
                                >
                                    <option value="all">Entire Fleet</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative">
                                <label className="reports-form-label">Start Date</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        className="reports-date-input pr-10"
                                        value={filters.startDate}
                                        onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                                    />
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                        <Calendar size={18} />
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <label className="reports-form-label">End Date</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        className="reports-date-input pr-10"
                                        value={filters.endDate}
                                        onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                                    />
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                        <Calendar size={18} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="reports-actions">
                            <button
                                type="button"
                                className="reports-btn-excel"
                                disabled={generating}
                                onClick={() => handleDownload('excel')}
                            >
                                {generating ? (
                                    <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <FileSpreadsheet className="h-5 w-5 shrink-0" />
                                )}
                                Generate Excel (.xlsx)
                            </button>
                            <button
                                type="button"
                                className="reports-btn-pdf"
                                disabled={generating}
                                onClick={() => handleDownload('pdf')}
                            >
                                {generating ? (
                                    <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <Download className="h-5 w-5 shrink-0" />
                                )}
                                Generate PDF (.pdf)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </MaintenanceLayout>
    );
};

export default ReportsDownload;
