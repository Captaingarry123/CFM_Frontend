import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import FixedSidebar from '../components/FixedSidebar';
import { Calendar, Search, Filter, Phone, Mail, Clock, Download, RefreshCw } from 'lucide-react';
import api from '../utils/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const AdminConsultations = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [consultations, setConsultations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    useEffect(() => {
        fetchConsultations();
    }, []);

    const fetchConsultations = async () => {
        try {
            setLoading(true);
            const response = await api.get('/consultations');
            setConsultations(response.data);
        } catch (error) {
            console.error('Error fetching consultations:', error);
            toast.error('Failed to load consultation bookings');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.patch(`/consultations/${id}/status`, { status: newStatus });
            toast.success(`Status updated to ${newStatus}`);
            fetchConsultations();
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update status');
        }
    };

    const exportToCsv = () => {
        if (!consultations.length) return;

        const headers = ['Date Booked', 'Name', 'Email', 'Phone', 'Preferred Date', 'Preferred Time', 'Timezone', 'Status', 'Message'];
        const csvContent = [
            headers.join(','),
            ...consultations.map(c => [
                `"${format(new Date(c.createdAt), 'dd MMM yyyy HH:mm')}"`,
                `"${c.fullName}"`,
                `"${c.workEmail}"`,
                `"${c.phone}"`,
                `"${c.preferredDate}"`,
                `"${c.preferredTime}"`,
                `"${c.timezone || ''}"`,
                `"${c.status}"`,
                `"${c.messageNote ? c.messageNote.replace(/"/g, '""') : ''}"`
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `consultation_bookings_${format(new Date(), 'yyyyMMdd')}.csv`;
        link.click();
    };

    const filteredConsultations = consultations.filter(c => {
        const matchesSearch = (c.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.workEmail?.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
            case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
            case 'Pending':
            default: return 'bg-amber-100 text-amber-800 border-amber-200';
        }
    };

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                    <p className="text-slate-500 font-medium">Loading consultations...</p>
                </div>
            </div>
        );
    }

    return (
        <PageLayout
            sidebarComponent={FixedSidebar}
            sidebarProps={{
                sidebarOpen,
                setSidebarOpen,
                user,
                logout,
                reminders: []
            }}
            sidebarOpen={sidebarOpen}
            header={
                <div className="flex items-center py-3">
                    <img
                        src="/Crewdex.png?v=1"
                        alt="Crewdex Logo"
                        className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
                    />
                    <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">CFM Group Admin</h1>
                </div>
            }
        >
            <div className="p-4 sm:p-8 max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                            <Calendar className="h-6 w-6 text-blue-600" />
                            Consultation Bookings
                        </h1>
                        <p className="text-slate-500 mt-1">Manage and track advisory session requests</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={fetchConsultations}
                            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-slate-200"
                            title="Refresh"
                        >
                            <RefreshCw className="h-5 w-5" />
                        </button>
                        <button
                            onClick={exportToCsv}
                            disabled={!consultations.length}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50"
                        >
                            <Download className="h-4 w-4" />
                            Export CSV
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="h-5 w-5 text-slate-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white min-w-[140px]"
                        >
                            <option value="All">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-sm font-medium text-slate-500 mb-1">Total Bookings</p>
                        <p className="text-2xl font-bold text-slate-900">{consultations.length}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-sm font-medium text-slate-500 mb-1">Confirmed</p>
                        <p className="text-2xl font-bold text-purple-600">{consultations.filter(c => c.status === 'Confirmed').length}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-sm font-medium text-slate-500 mb-1">Completed</p>
                        <p className="text-2xl font-bold text-green-600">{consultations.filter(c => c.status === 'Completed').length}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-sm font-medium text-slate-500 mb-1">Pending/Unpaid</p>
                        <p className="text-2xl font-bold text-amber-600">{consultations.filter(c => c.status === 'Pending').length}</p>
                    </div>
                </div>

                {/* Consultations List */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    {filteredConsultations.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
                                        <th className="px-6 py-4 whitespace-nowrap">Requested Date/Time (UTC)</th>
                                        <th className="px-6 py-4">Client Details</th>
                                        <th className="px-6 py-4">Message Note</th>
                                        <th className="px-6 py-4 w-40">Status</th>
                                        <th className="px-6 py-4 whitespace-nowrap text-right">Date Booked</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {filteredConsultations.map((consultation) => (
                                        <tr key={consultation._id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 font-medium text-slate-900">
                                                    <Calendar className="h-4 w-4 text-blue-500" />
                                                    {consultation.preferredDate}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                                                    <Clock className="h-4 w-4 text-amber-500" />
                                                    {consultation.preferredTime}
                                                </div>
                                                {consultation.timezone && (
                                                    <div className="text-xs text-slate-400 mt-1 ml-6 bg-slate-100 inline-block px-2 py-0.5 rounded">
                                                        {consultation.timezone}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold text-slate-900">{consultation.fullName}</div>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                                                    <Mail className="h-3.5 w-3.5" />
                                                    <a href={`mailto:${consultation.workEmail}`} className="hover:text-blue-600 transition-colors">{consultation.workEmail}</a>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                                                    <Phone className="h-3.5 w-3.5" />
                                                    <a href={`tel:${consultation.phone}`} className="hover:text-blue-600 transition-colors">{consultation.phone}</a>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-slate-600 line-clamp-3 max-w-xs" title={consultation.messageNote}>
                                                    {consultation.messageNote || <span className="text-slate-400 italic">No message provided</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <select
                                                    value={consultation.status}
                                                    onChange={(e) => handleStatusChange(consultation._id, e.target.value)}
                                                    className={`text-xs font-bold px-3 py-1.5 rounded-full border outline-none cursor-pointer ${getStatusColor(consultation.status)}`}
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Confirmed">Confirmed</option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                            </td>
                                            <td className="px-6 py-4 text-right whitespace-nowrap text-sm text-slate-500">
                                                {format(new Date(consultation.createdAt), 'dd MMM yyyy')}
                                                <div className="text-xs text-slate-400 mt-0.5">
                                                    {format(new Date(consultation.createdAt), 'HH:mm')}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="p-12 text-center text-slate-500">
                            <Calendar className="h-12 w-12 mx-auto text-slate-300 mb-4" />
                            <p className="text-lg font-medium text-slate-900 mb-1">No consultations found</p>
                            <p>We couldn't find any bookings matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </PageLayout>
    );
};

export default AdminConsultations;
