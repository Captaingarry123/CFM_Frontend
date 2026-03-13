import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import { FileText, Download, ChevronLeft, Calendar, Ship, FileSpreadsheet } from 'lucide-react';
import { Card, Button, Input } from '../../components/common';
import toast from 'react-hot-toast';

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
                    <Button variant="ghost" size="sm" icon={ChevronLeft} onClick={() => navigate(-1)} className="mr-4" />
                    <FileText className="h-8 w-8 mr-3 text-orange-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Fleet Reports Center
                    </h1>
                </div>
            }
        >
            <div className="max-w-4xl space-y-8">
                <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Generate Global Maintenance & Safety Reports</p>

                <Card title="Report Configuration" subtitle="Define scope and time range">
                    <div className="space-y-6 p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                                <select
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold uppercase italic"
                                    value={filters.reportType}
                                    onChange={(e) => setFilters({ ...filters, reportType: e.target.value })}
                                >
                                    <option value="WorkOrders">Work Orders Summary</option>
                                    <option value="EngineLogs">Engine Performance Logs</option>
                                    <option value="Incidents">Safety Incident Logs</option>
                                    <option value="Compliance">Certification Audit</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Scope</label>
                                <select
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold"
                                    value={filters.vesselId}
                                    onChange={(e) => setFilters({ ...filters, vesselId: e.target.value })}
                                >
                                    <option value="all">Entire Fleet</option>
                                    {/* Vessels would be populated here */}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Start Date"
                                type="date"
                                value={filters.startDate}
                                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                                icon={<Calendar size={14} />}
                            />
                            <Input
                                label="End Date"
                                type="date"
                                value={filters.endDate}
                                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                                icon={<Calendar size={14} />}
                            />
                        </div>

                        <div className="flex flex-col md:flex-row gap-4 pt-6 border-t font-black">
                            <Button
                                className="flex-1 h-12 text-lg"
                                variant="primary"
                                icon={FileSpreadsheet}
                                loading={generating}
                                onClick={() => handleDownload('excel')}
                            >
                                GENERATE EXCEL (.XLSX)
                            </Button>
                            <Button
                                className="flex-1 h-12 text-lg"
                                variant="danger"
                                icon={Download}
                                loading={generating}
                                onClick={() => handleDownload('pdf')}
                            >
                                GENERATE PDF (.PDF)
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </MaintenanceLayout>
    );
};

export default ReportsDownload;
