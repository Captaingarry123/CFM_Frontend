import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import FixedSidebar from '../components/FixedSidebar';
import { Dropdown } from '../components/common';
import { Calendar, Search, Filter, Phone, Mail, Clock, Download, RefreshCw, Upload, X, FileText, Globe, ExternalLink, Printer } from 'lucide-react';
import api from '../utils/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const COUNTRY_CODE_TO_NAME = {
    '91': 'India',
    '61': 'Australia',
    '1': 'USA/Canada',
    '44': 'UK',
    '971': 'UAE',
    '65': 'Singapore',
    '60': 'Malaysia',
    '63': 'Philippines',
    '62': 'Indonesia',
    '81': 'Japan',
    '82': 'South Korea',
    '86': 'China',
    '33': 'France',
    '49': 'Germany',
    '31': 'Netherlands',
    '39': 'Italy',
    '34': 'Spain',
    '27': 'South Africa',
    '234': 'Nigeria',
    '55': 'Brazil',
    '52': 'Mexico',
    '353': 'Ireland',
    '64': 'New Zealand',
    '48': 'Poland',
    '7': 'Russia',
    '90': 'Turkey',
    '966': 'Saudi Arabia',
    '20': 'Egypt',
    '880': 'Bangladesh',
    '92': 'Pakistan',
    '94': 'Sri Lanka',
    '977': 'Nepal',
    '': 'Other'
};

const getCountryNameFromConsultation = (consultation) => {
    if (!consultation) return '';
    if (consultation.countryName) return consultation.countryName;
    if (consultation.countryCode && COUNTRY_CODE_TO_NAME[consultation.countryCode]) {
        return COUNTRY_CODE_TO_NAME[consultation.countryCode];
    }
    if (consultation.phone) {
        const match = String(consultation.phone).match(/\+?(\d+)/);
        if (match && COUNTRY_CODE_TO_NAME[match[1]]) {
            return COUNTRY_CODE_TO_NAME[match[1]];
        }
    }
    return '';
};

const AdminConsultations = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [consultations, setConsultations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [countryFilter, setCountryFilter] = useState('');
    const [selectedConsultation, setSelectedConsultation] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [uploadConsultation, setUploadConsultation] = useState(null);
    const [uploadFiles, setUploadFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const MAX_FILES = 5;
    const selectedCountryName = selectedConsultation ? getCountryNameFromConsultation(selectedConsultation) : '';

    const handlePrintConsultation = () => {
        if (!selectedConsultation) return;
        const content = document.getElementById('consultation-print-section');
        if (!content) return;

        const printWindow = window.open('', '_blank', 'width=900,height=650');
        if (!printWindow) return;

        printWindow.document.write(`
            <!doctype html>
            <html>
                <head>
                    <title>Consultation Details</title>
                    <style>
                        body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 24px; color: #0f172a; }
                        h1, h2, h3, h4 { color: #020617; }
                        .section-title { font-size: 18px; font-weight: 600; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
                        .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
                        .label { font-size: 12px; color: #64748b; margin-bottom: 2px; }
                        .value { font-size: 14px; font-weight: 500; color: #0f172a; }
                        table { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 8px; }
                        th, td { border: 1px solid #e2e8f0; padding: 6px 8px; text-align: left; }
                        th { background-color: #f8fafc; font-weight: 600; }
                    </style>
                </head>
                <body>
                    ${content.innerHTML}
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    };

    const handleDownloadConsultation = () => {
        if (!selectedConsultation) return;

        const id =
            selectedConsultation.consultationId ||
            (selectedConsultation._id ? String(selectedConsultation._id).slice(-8) : 'consultation');

        const doc = new jsPDF({
            orientation: 'p',
            unit: 'pt',
            format: 'a4'
        });

        let cursorY = 40;

        const addSectionTitle = (title) => {
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(13);
            doc.text(title, 40, cursorY);
            cursorY += 8;
            doc.setLineWidth(0.5);
            doc.line(40, cursorY, 555, cursorY);
            cursorY += 12;
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
        };

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(15);
        doc.text(`Consultation Details - ${id}`, 40, cursorY);
        cursorY += 20;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');

        // Initial Booking table
        addSectionTitle('Initial Booking');
        const initialRows = [
            ['Name', selectedConsultation.fullName || ''],
            ['Email', selectedConsultation.workEmail || ''],
            ['Phone', selectedConsultation.phone || ''],
        ];
        if (selectedCountryName) {
            initialRows.push(['Country', selectedCountryName]);
        }
        initialRows.push([
            'Preferred Date/Time',
            `${selectedConsultation.preferredDate || ''} ${selectedConsultation.preferredTime || ''} ${selectedConsultation.timezone || ''
                }`.trim()
        ]);

        autoTable(doc, {
            startY: cursorY,
            head: [['Field', 'Value']],
            body: initialRows,
            theme: 'grid',
            styles: { fontSize: 9, cellPadding: 4 },
            headStyles: { fillColor: [0, 170, 219], textColor: 255 },
            columnStyles: {
                0: { cellWidth: 140, fontStyle: 'bold' },
                1: { cellWidth: 380 }
            }
        });
        cursorY = doc.lastAutoTable.finalY + 16;

        // Message section as table
        if (selectedConsultation.messageNote) {
            addSectionTitle('Message');
            autoTable(doc, {
                startY: cursorY,
                head: [['Message']],
                body: [[selectedConsultation.messageNote || 'N/A']],
                theme: 'grid',
                styles: { fontSize: 9, cellPadding: 4 },
                headStyles: { fillColor: [0, 170, 219], textColor: 255 },
                columnStyles: { 0: { cellWidth: 520 } }
            });
            cursorY = doc.lastAutoTable.finalY + 16;
        }

        // Career details tables
        if (selectedConsultation.careerDetails) {
            const cd = selectedConsultation.careerDetails;
            addSectionTitle('Career Form Details');

            const careerRows = [
                ['Nationality', cd.nationality || ''],
                ['Current Rank', cd.currentRank || ''],
                ['Current Sector', cd.currentSector || ''],
                ['Target Rank / Path', cd.targetRankCareerPath || ''],
                ['Most Important Goal', cd.singleMostImportantGoal || ''],
                ['Transition Sectors', cd.transitionSectors || '']
            ];
            if (cd.targetSector) careerRows.push(['Target Sector', cd.targetSector]);
            if (cd.reasonForTransition) careerRows.push(['Reason for Transition', cd.reasonForTransition]);

            autoTable(doc, {
                startY: cursorY,
                head: [['Field', 'Value']],
                body: careerRows,
                theme: 'grid',
                styles: { fontSize: 9, cellPadding: 4 },
                headStyles: { fillColor: [0, 170, 219], textColor: 255 },
                columnStyles: {
                    0: { cellWidth: 160, fontStyle: 'bold' },
                    1: { cellWidth: 360 }
                }
            });
            cursorY = doc.lastAutoTable.finalY + 16;

            if (Array.isArray(cd.certificates) && cd.certificates.filter((c) => c.name).length > 0) {
                addSectionTitle('Certificates');
                autoTable(doc, {
                    startY: cursorY,
                    head: [['Name', 'Issue Date', 'Expiry Date']],
                    body: cd.certificates
                        .filter((c) => c.name)
                        .map((cert) => [cert.name, cert.issueDate || 'N/A', cert.expiryDate || 'N/A']),
                    theme: 'grid',
                    styles: { fontSize: 8, cellPadding: 3 },
                    headStyles: { fillColor: [0, 170, 219], textColor: 255 }
                });
                cursorY = doc.lastAutoTable.finalY + 16;
            }

            if (Array.isArray(cd.seaServiceRecords) && cd.seaServiceRecords.filter((r) => r.vesselName).length > 0) {
                addSectionTitle('Sea Service Records');
                autoTable(doc, {
                    startY: cursorY,
                    head: [['Vessel', 'Type', 'Flag', 'Rank', 'Sign On', 'Sign Off']],
                    body: cd.seaServiceRecords
                        .filter((r) => r.vesselName)
                        .map((r) => [
                            r.vesselName,
                            r.vesselType || 'N/A',
                            r.flagState || 'N/A',
                            r.rankOnboard || 'N/A',
                            r.signOn || 'N/A',
                            r.signOff || 'N/A'
                        ]),
                    theme: 'grid',
                    styles: { fontSize: 8, cellPadding: 3 },
                    headStyles: { fillColor: [0, 170, 219], textColor: 255 }
                });
                cursorY = doc.lastAutoTable.finalY + 16;
            }
        }

        doc.save(`consultation_${id}.pdf`);
    };

    const handleStatusCardClick = (status) => {
        setStatusFilter(status);
        setSearchTerm('');
        setCountryFilter('');
        const listSection = document.getElementById('consultations-list');
        if (listSection) {
            listSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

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

        const headers = ['Consultation ID', 'Date Booked', 'Name', 'Email', 'Phone', 'Country', 'Preferred Date', 'Preferred Time', 'Timezone', 'Status', 'Message'];
        const csvContent = [
            headers.join(','),
            ...consultations.map(c => [
                `"${c.consultationId || (c._id ? String(c._id).slice(-8) : '')}"`,
                `"${format(new Date(c.createdAt), 'dd MMM yyyy HH:mm')}"`,
                `"${c.fullName}"`,
                `"${c.workEmail}"`,
                `"${c.phone}"`,
                `"${getCountryNameFromConsultation(c) || ''}"`,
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
        const matchesSearch = (
            c.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.workEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (c.consultationId || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        const countryFilterValue = countryFilter.trim().toLowerCase();
        const countryName = getCountryNameFromConsultation(c).toLowerCase();
        const matchesCountry = !countryFilterValue || countryName.includes(countryFilterValue);
        return matchesSearch && matchesStatus && matchesCountry;
    });

    const openUploadModal = (consultation) => {
        setUploadConsultation(consultation);
        setUploadFiles([]);
    };

    const onFileSelect = (e) => {
        const files = e.target.files ? Array.from(e.target.files) : [];
        const existing = (uploadConsultation?.attachments?.length) || 0;
        const allowed = Math.min(MAX_FILES - existing, MAX_FILES);
        const toAdd = files.slice(0, allowed);
        setUploadFiles(toAdd);
        e.target.value = '';
    };

    const removeUploadFile = (index) => {
        setUploadFiles(prev => prev.filter((_, i) => i !== index));
    };

    const submitUpload = async () => {
        if (!uploadConsultation || uploadFiles.length === 0) return;
        const existing = (uploadConsultation.attachments?.length) || 0;
        if (existing + uploadFiles.length > MAX_FILES) {
            toast.error(`Maximum ${MAX_FILES} files allowed. Already ${existing} uploaded.`);
            return;
        }
        setUploading(true);
        try {
            const formData = new FormData();
            uploadFiles.forEach(f => formData.append('files', f));
            await api.post(`/consultations/${uploadConsultation._id}/upload`, formData);
            toast.success(`${uploadFiles.length} file(s) uploaded`);
            setUploadConsultation(null);
            setUploadFiles([]);
            fetchConsultations();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
            case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
            case 'Pending':
            default: return 'bg-amber-100 text-amber-800 border-amber-200';
        }
    };

    const statusFilterOptions = [
        { value: 'All', label: 'All Statuses' },
        { value: 'Pending', label: 'Pending' },
        { value: 'Confirmed', label: 'Confirmed' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Cancelled', label: 'Cancelled' }
    ];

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
            <div className="pt-4 sm:pt-8 pb-6 px-0 w-full">
                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200/70 bg-gradient-to-br from-white via-slate-50 to-blue-50/60 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 shadow-sm ring-1 ring-blue-100">
                                <Calendar className="h-5 w-5" />
                            </span>
                            Consultation Bookings
                        </h1>
                        <p className="mt-2 text-slate-500">Manage and track advisory session requests</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={fetchConsultations}
                            className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                            title="Refresh"
                        >
                            <RefreshCw className="h-5 w-5" />
                        </button>
                        <button
                            onClick={exportToCsv}
                            disabled={!consultations.length}
                            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-medium text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 disabled:opacity-50"
                        >
                            <Download className="h-4 w-4" />
                            Export CSV
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/95 p-4 shadow-sm sm:flex-row sm:flex-wrap">
                    <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-2.5 pl-10 pr-4 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="relative flex-1 min-w-[200px]">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by country..."
                            value={countryFilter}
                            onChange={(e) => setCountryFilter(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/60 py-2.5 pl-10 pr-4 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="relative min-w-[200px]">
                        <Dropdown
                            value={statusFilter}
                            onChange={setStatusFilter}
                            options={statusFilterOptions}
                            placeholder="All Statuses"
                            className="w-full"
                            leftIcon={Filter}
                            forceBelow
                            maxMenuHeight="none"
                        />
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="mb-6 grid grid-cols-2 gap-2.5 md:grid-cols-4">
                    <button
                        type="button"
                        onClick={() => handleStatusCardClick('All')}
                        className={`group text-left rounded-2xl border-0 p-0 transition-all duration-300 ${statusFilter === 'All' ? 'ring-2 ring-blue-400/70' : ''
                            }`}
                    >
                        <div className="relative h-[84px] overflow-hidden rounded-2xl bg-gradient-to-br from-white via-blue-50/40 to-blue-100/70 p-3.5 shadow-sm ring-1 ring-blue-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                            <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-blue-200/40 blur-2xl" />
                            <div className="relative flex h-full items-center justify-between">
                                <div className="flex items-center">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-blue-100">
                                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                                    </div>
                                    <div className="ml-2">
                                        <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Total Bookings</p>
                                        <p className="text-lg font-bold leading-tight text-slate-900">{consultations.length}</p>
                                    </div>
                                </div>
                                <span className="whitespace-nowrap rounded-full bg-blue-600/10 px-1.5 py-1 text-[10px] font-semibold text-blue-700">All</span>
                            </div>
                        </div>
                    </button>
                    <button
                        type="button"
                        onClick={() => handleStatusCardClick('Confirmed')}
                        className={`group text-left rounded-2xl border-0 p-0 transition-all duration-300 ${statusFilter === 'Confirmed' ? 'ring-2 ring-purple-400/70' : ''
                            }`}
                    >
                        <div className="relative h-[84px] overflow-hidden rounded-2xl bg-gradient-to-br from-white via-violet-50/40 to-purple-100/80 p-3.5 shadow-sm ring-1 ring-purple-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                            <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-purple-200/40 blur-2xl" />
                            <div className="relative flex h-full items-center justify-between">
                                <div className="flex items-center">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-purple-100">
                                        <Calendar className="h-3.5 w-3.5 text-purple-600" />
                                    </div>
                                    <div className="ml-2">
                                        <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Confirmed</p>
                                        <p className="text-lg font-bold leading-tight text-purple-600">{consultations.filter(c => c.status === 'Confirmed').length}</p>
                                    </div>
                                </div>
                                <span className="whitespace-nowrap rounded-full bg-purple-600/10 px-1.5 py-1 text-[10px] font-semibold text-purple-700">Booked</span>
                            </div>
                        </div>
                    </button>
                    <button
                        type="button"
                        onClick={() => handleStatusCardClick('Completed')}
                        className={`group text-left rounded-2xl border-0 p-0 transition-all duration-300 ${statusFilter === 'Completed' ? 'ring-2 ring-green-400/70' : ''
                            }`}
                    >
                        <div className="relative h-[84px] overflow-hidden rounded-2xl bg-gradient-to-br from-white via-emerald-50/40 to-green-100/80 p-3.5 shadow-sm ring-1 ring-green-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                            <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-green-200/40 blur-2xl" />
                            <div className="relative flex h-full items-center justify-between">
                                <div className="flex items-center">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-green-100">
                                        <Calendar className="h-3.5 w-3.5 text-green-600" />
                                    </div>
                                    <div className="ml-2">
                                        <p className="text-[15px] font-semibold leading-tight text-slate-700 whitespace-nowrap">Completed</p>
                                        <p className="text-lg font-bold leading-tight text-green-600">{consultations.filter(c => c.status === 'Completed').length}</p>
                                    </div>
                                </div>
                                <span className="whitespace-nowrap rounded-full bg-green-600/10 px-1.5 py-1 text-[10px] font-semibold text-green-700">Done</span>
                            </div>
                        </div>
                    </button>
                    <button
                        type="button"
                        onClick={() => handleStatusCardClick('Pending')}
                        className={`group text-left rounded-2xl border-0 p-0 transition-all duration-300 ${statusFilter === 'Pending' ? 'ring-2 ring-amber-400/70' : ''
                            }`}
                    >
                        <div className="relative h-[84px] overflow-hidden rounded-2xl bg-gradient-to-br from-white via-amber-50/40 to-yellow-100/80 p-3.5 shadow-sm ring-1 ring-amber-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                            <div className="absolute right-0 top-0 h-14 w-14 translate-x-4 -translate-y-4 rounded-full bg-amber-200/40 blur-2xl" />
                            <div className="relative flex h-full items-center justify-between">
                                <div className="flex items-center">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-amber-100">
                                        <Clock className="h-3.5 w-3.5 text-amber-600" />
                                    </div>
                                    <div className="ml-2">
                                        <p className="text-sm font-semibold leading-tight text-slate-700 whitespace-nowrap">Pending/Unpaid</p>
                                        <p className="text-lg font-bold leading-tight text-amber-600">{consultations.filter(c => c.status === 'Pending').length}</p>
                                    </div>
                                </div>
                                <span className="whitespace-nowrap rounded-full bg-amber-600/10 px-1.5 py-1 text-[10px] font-semibold text-amber-700">Pending</span>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Consultations List */}
                <div id="consultations-list" className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    {filteredConsultations.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#00AADB] text-white text-xs font-semibold uppercase tracking-wider">
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 whitespace-nowrap text-left">Consultation ID</th>
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 whitespace-nowrap text-left">Requested Date/Time (UTC)</th>
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-left">Client Details</th>
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-left">Message Note</th>
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 w-40 text-left">Status</th>
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 whitespace-nowrap text-right">Date Booked</th>
                                        <th className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 whitespace-nowrap text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {filteredConsultations.map((consultation) => (
                                        <tr key={consultation._id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <span className="text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded" title={consultation.consultationId || consultation._id}>
                                                    {consultation.consultationId || (consultation._id ? String(consultation._id).slice(-8) : '—')}
                                                </span>
                                            </td>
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
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => { setSelectedConsultation(consultation); setIsModalOpen(true); }}
                                                        className="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded text-xs font-medium transition-colors"
                                                    >
                                                        View Details
                                                    </button>
                                                    <button
                                                        onClick={() => openUploadModal(consultation)}
                                                        className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded text-xs font-medium transition-colors flex items-center gap-1"
                                                        title="Upload files (max 5)"
                                                    >
                                                        <Upload className="h-3.5 w-3.5" />
                                                        Upload
                                                    </button>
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

            {/* Modal for Consultation Details */}
            {isModalOpen && selectedConsultation && (
                <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto mt-10 sm:mt-16">
                        <div className="p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-white">
                            <h2 className="text-xl font-bold">Consultation Details</h2>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handlePrintConsultation}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                                >
                                    <Printer className="h-4 w-4" />
                                    <span className="hidden sm:inline">Print</span>
                                </button>
                                <button
                                    onClick={handleDownloadConsultation}
                                    className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                                >
                                    <Download className="h-4 w-4" />
                                    <span className="hidden sm:inline">Download</span>
                                </button>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="ml-2 text-slate-500 hover:text-slate-800 text-2xl font-bold leading-none"
                                >
                                    &times;
                                </button>
                            </div>
                        </div>
                        <div id="consultation-print-section" className="p-6">
                            <h3 className="text-lg font-semibold border-b pb-2 mb-4">Initial Booking</h3>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div><p className="text-sm text-slate-500">Name</p><p className="font-medium">{selectedConsultation.fullName}</p></div>
                                <div><p className="text-sm text-slate-500">Email</p><p className="font-medium">{selectedConsultation.workEmail}</p></div>
                                <div><p className="text-sm text-slate-500">Phone</p><p className="font-medium">{selectedConsultation.phone}</p></div>
                                {selectedCountryName && (
                                    <div><p className="text-sm text-slate-500">Country</p><p className="font-medium">{selectedCountryName}</p></div>
                                )}
                                <div><p className="text-sm text-slate-500">Preferred Date/Time</p><p className="font-medium">{selectedConsultation.preferredDate} {selectedConsultation.preferredTime} {selectedConsultation.timezone}</p></div>
                                <div className="col-span-2"><p className="text-sm text-slate-500">Message</p><p className="font-medium">{selectedConsultation.messageNote || 'N/A'}</p></div>
                            </div>

                            {/* Uploaded Documents */}
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold border-b pb-2 mb-3">Uploaded Documents</h3>
                                {selectedConsultation.attachments && selectedConsultation.attachments.length > 0 ? (
                                    <ul className="space-y-2">
                                        {selectedConsultation.attachments.map((att, index) => (
                                            <li key={index}>
                                                <a
                                                    href={att.fileUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                                                >
                                                    <FileText className="h-4 w-4 flex-shrink-0" />
                                                    {att.fileName || `Document ${index + 1}`}
                                                    <ExternalLink className="h-3.5 w-3.5" />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-amber-700 font-medium bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                                        No documents have been uploaded for this consultation yet.
                                    </p>
                                )}
                            </div>

                            {selectedConsultation.careerDetails ? (
                                <>
                                    <h3 className="text-lg font-semibold border-b pb-2 mb-4">Career Form Details</h3>
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div><p className="text-sm text-slate-500">Nationality</p><p className="font-medium">{selectedConsultation.careerDetails.nationality}</p></div>
                                        <div><p className="text-sm text-slate-500">Current Rank</p><p className="font-medium">{selectedConsultation.careerDetails.currentRank}</p></div>
                                        <div><p className="text-sm text-slate-500">Current Sector</p><p className="font-medium">{selectedConsultation.careerDetails.currentSector}</p></div>
                                        <div><p className="text-sm text-slate-500">Target Rank / Path</p><p className="font-medium">{selectedConsultation.careerDetails.targetRankCareerPath}</p></div>
                                        <div><p className="text-sm text-slate-500">Most Important Goal</p><p className="font-medium">{selectedConsultation.careerDetails.singleMostImportantGoal}</p></div>
                                        <div><p className="text-sm text-slate-500">Transition Sectors</p><p className="font-medium">{selectedConsultation.careerDetails.transitionSectors}</p></div>
                                        {selectedConsultation.careerDetails.targetSector && <div><p className="text-sm text-slate-500">Target Sector</p><p className="font-medium">{selectedConsultation.careerDetails.targetSector}</p></div>}
                                        {selectedConsultation.careerDetails.reasonForTransition && <div><p className="text-sm text-slate-500">Reason for Transition</p><p className="font-medium">{selectedConsultation.careerDetails.reasonForTransition}</p></div>}
                                    </div>

                                    {selectedConsultation.careerDetails.certificates && selectedConsultation.careerDetails.certificates.filter(c => c.name).length > 0 && (
                                        <div className="mb-6 overflow-x-auto">
                                            <h4 className="font-medium text-slate-700 mb-2">Certificates</h4>
                                            <table className="w-full text-sm border text-left">
                                                <thead><tr className="bg-slate-50 border-b"><th className="p-2">Name</th><th className="p-2">Issue Date</th><th className="p-2">Expiry Date</th></tr></thead>
                                                <tbody>
                                                    {selectedConsultation.careerDetails.certificates.filter(c => c.name).map((cert, i) => (
                                                        <tr key={i} className="border-b"><td className="p-2">{cert.name}</td><td className="p-2">{cert.issueDate}</td><td className="p-2">{cert.expiryDate}</td></tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    {selectedConsultation.careerDetails.seaServiceRecords && selectedConsultation.careerDetails.seaServiceRecords.filter(r => r.vesselName).length > 0 && (
                                        <div className="mb-6 overflow-x-auto">
                                            <h4 className="font-medium text-slate-700 mb-2">Sea Service Records</h4>
                                            <table className="w-full text-sm border text-left">
                                                <thead><tr className="bg-slate-50 border-b"><th className="p-2">Vessel</th><th className="p-2">Type</th><th className="p-2">Flag</th><th className="p-2">Rank</th><th className="p-2">Sign On</th><th className="p-2">Sign Off</th></tr></thead>
                                                <tbody>
                                                    {selectedConsultation.careerDetails.seaServiceRecords.filter(r => r.vesselName).map((r, i) => (
                                                        <tr key={i} className="border-b"><td className="p-2">{r.vesselName}</td><td className="p-2">{r.vesselType}</td><td className="p-2">{r.flagState}</td><td className="p-2">{r.rankOnboard}</td><td className="p-2">{r.signOn}</td><td className="p-2">{r.signOff}</td></tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="text-slate-500 italic">No career details have been submitted yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Upload modal - max 5 files */}
            {uploadConsultation && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
                        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <Upload className="h-5 w-5 text-slate-600" />
                                Upload Files (max {MAX_FILES})
                            </h2>
                            <button onClick={() => { setUploadConsultation(null); setUploadFiles([]); }} className="text-slate-500 hover:text-slate-800 text-2xl font-bold">&times;</button>
                        </div>
                        <div className="p-4">
                            <p className="text-sm text-slate-500 mb-2">
                                Consultation: <span className="font-medium text-slate-700">{uploadConsultation.fullName}</span>
                                {uploadConsultation.attachments?.length > 0 && (
                                    <span className="ml-1">({uploadConsultation.attachments.length} file(s) already uploaded)</span>
                                )}
                            </p>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-medium text-slate-700">Select files</span>
                                <input
                                    type="file"
                                    multiple
                                    onChange={onFileSelect}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-50 file:text-blue-600 file:font-medium hover:file:bg-blue-100"
                                />
                            </label>
                            {uploadFiles.length > 0 && (
                                <ul className="mt-3 space-y-2">
                                    {uploadFiles.map((f, i) => (
                                        <li key={i} className="flex items-center justify-between text-sm bg-slate-50 px-3 py-2 rounded border border-slate-200">
                                            <span className="flex items-center gap-2 truncate">
                                                <FileText className="h-4 w-4 text-slate-400 flex-shrink-0" />
                                                {f.name}
                                            </span>
                                            <button type="button" onClick={() => removeUploadFile(i)} className="text-slate-400 hover:text-red-600 p-1">
                                                <X className="h-4 w-4" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <p className="text-xs text-slate-400 mt-2">
                                You can add up to {MAX_FILES - (uploadConsultation.attachments?.length || 0)} more file(s).
                            </p>
                        </div>
                        <div className="p-4 border-t border-slate-200 flex justify-end gap-2">
                            <button
                                onClick={() => { setUploadConsultation(null); setUploadFiles([]); }}
                                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={submitUpload}
                                disabled={uploadFiles.length === 0 || uploading}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {uploading ? (
                                    <>
                                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                                        Uploading...
                                    </>
                                ) : (
                                    <>Upload {uploadFiles.length ? `(${uploadFiles.length})` : ''}</>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PageLayout>
    );
};

export default AdminConsultations;
