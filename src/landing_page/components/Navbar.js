import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Search, CheckCircle, Clock, XCircle, AlertCircle, User, Calendar, MapPin, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';
import Modal from '../../components/common/Modal';

const Navbar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    // Track Application Modal State
    const [showTrackModal, setShowTrackModal] = useState(false);
    const [trackCrewId, setTrackCrewId] = useState('');
    const [trackLoading, setTrackLoading] = useState(false);
    const [trackCrewData, setTrackCrewData] = useState(null);
    const [trackError, setTrackError] = useState(null);

    // Track Application Functions
    const handleTrackApplication = async () => {
        if (!trackCrewId.trim()) {
            toast.error('Please enter your Crew ID');
            return;
        }

        setTrackLoading(true);
        setTrackError(null);
        setTrackCrewData(null);

        try {
            const response = await api.get(`/crew/track/${trackCrewId.trim()}`);
            setTrackCrewData(response.data.crew);
            toast.success('Application found!');
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Crew application not found. Please check your Crew ID.';
            setTrackError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setTrackLoading(false);
        }
    };

    const handleCloseTrackModal = () => {
        setShowTrackModal(false);
        setTrackCrewId('');
        setTrackCrewData(null);
        setTrackError(null);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="h-8 w-8 text-green-500" />;
            case 'pending':
                return <Clock className="h-8 w-8 text-yellow-500" />;
            case 'rejected':
                return <XCircle className="h-8 w-8 text-red-500" />;
            case 'missing_docs':
                return <AlertCircle className="h-8 w-8 text-orange-500" />;
            default:
                return <Clock className="h-8 w-8 text-gray-500" />;
        }
    };

    const formatDate = (date) => {
        if (!date) return 'N/A';
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md dark:bg-background-dark/80 dark:border-white/10">
            <div className="w-full px-4 sm:px-6 lg:px-10">
                <div className="flex justify-between items-center h-20">
                    {/* Logo - Left Side Corner */}
                    <Link to="/" className="flex items-center shrink-0">
                        <img src="/images/Logo.png" alt="Crewdex Logo" className="h-12 w-auto" />
                    </Link>

                    {/* Navigation - Properly Set Center-Left */}
                    <nav className="hidden xl:flex items-center gap-8 ml-10 flex-1 h-full">
                        {[
                            { path: '/', label: 'Home' },
                            { path: '/crew-management', label: 'Crew management' },
                            { path: '/about', label: 'Procurement Marketplace' },
                            { path: '/finance', label: 'Payroll & Compliance' },
                            { path: '/training', label: 'Training & Analytics' },
                        ].map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative h-20 flex items-center text-sm font-bold transition-colors ${location.pathname === link.path
                                    ? 'text-primary dark:text-white'
                                    : 'text-primary/70 hover:text-primary dark:text-slate-300'
                                    }`}
                            >
                                {link.label}
                                {location.pathname === link.path && (
                                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary dark:bg-white animate-in fade-in slide-in-from-bottom-1 duration-300"></div>
                                )}
                            </Link>
                        ))}

                        {/* More Dropdown */}
                        <div className="relative group h-20 flex items-center">
                            <button className={`flex items-center gap-1 text-sm font-bold transition-colors ${['/contact', '/it-solutions', '/careers'].includes(location.pathname)
                                ? 'text-primary dark:text-white'
                                : 'text-primary/70 hover:text-primary dark:text-slate-300'
                                }`}>
                                More <span className="material-symbols-outlined text-sm">expand_more</span>
                                {['/contact', '/it-solutions', '/careers'].includes(location.pathname) && (
                                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary dark:bg-white animate-in fade-in slide-in-from-bottom-1 duration-300"></div>
                                )}
                            </button>
                            <div className="absolute top-full left-0 w-48 bg-white dark:bg-background-dark border border-primary/10 dark:border-white/10 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                <Link to="/contact" className="block px-4 py-2 text-sm font-semibold text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors dark:text-slate-300">
                                    Contact Us
                                </Link>
                                <Link to="/it-solutions" className="block px-4 py-2 text-sm font-semibold text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors dark:text-slate-300">
                                    IT Solutions
                                </Link>
                                <Link to="/careers" className="block px-4 py-2 text-sm font-semibold text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors dark:text-slate-300">
                                    Careers
                                </Link>
                            </div>
                        </div>
                    </nav>

                    {/* Actions - Right Side Corner */}
                    <div className="flex items-center gap-6">
                        <Link to="/register" className="hidden lg:block text-sm font-black text-primary dark:text-white hover:text-primary/70 transition-colors uppercase tracking-wider">
                            Register
                        </Link>

                        {/* Track Application */}
                        <button
                            onClick={() => setShowTrackModal(true)}
                            className="hidden lg:flex items-center gap-2 bg-white border-2 border-primary-600 text-primary-600 px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-50 transition-all shadow-md shrink-0"
                        >
                            <span className="material-symbols-outlined text-lg">search</span>
                            Track Application
                        </button>

                        {/* Login Dropdown - Right Corner */}
                        <div className="relative group hidden lg:block">
                            <button className="flex items-center gap-2 bg-gradient-to-r from-primary-400 to-primary-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:from-primary-500 hover:to-primary-700 transition-all shadow-lg shrink-0">
                                Login <span className="material-symbols-outlined text-sm">expand_more</span>
                            </button>
                            <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-background-dark border border-primary-100 dark:border-white/10 rounded-2xl shadow-2xl py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform translate-y-2 group-hover:translate-y-0">

                                {/* Crewdex Login Section */}
                                <div className="px-5 mb-2">
                                    <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] mb-2">Crewdex Login</p>
                                    <div className="space-y-1">
                                        <Link to="/admin/login" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-300">
                                            <span className="material-symbols-outlined text-xl opacity-70">admin_panel_settings</span>
                                            Admin Login
                                        </Link>
                                        <Link to="/client/login" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-300">
                                            <span className="material-symbols-outlined text-xl opacity-70">person</span>
                                            Client Login
                                        </Link>
                                        <Link to="/vessel/login" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-300">
                                            <span className="material-symbols-outlined text-xl opacity-70">sailing</span>
                                            Vessel Login
                                        </Link>
                                    </div>
                                </div>

                                <div className="h-px bg-gray-100 mx-5 my-3"></div>

                                {/* Procurement Login Section */}
                                <div className="px-5">
                                    <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] mb-2">Procurement Login</p>
                                    <div className="space-y-1">
                                        <Link to="#" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-300">
                                            <span className="material-symbols-outlined text-xl opacity-70">admin_panel_settings</span>
                                            Admin Login
                                        </Link>
                                        <Link to="#" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-300">
                                            <span className="material-symbols-outlined text-xl opacity-70">storefront</span>
                                            Vendor Login
                                        </Link>
                                        <Link to="#" className="flex items-center gap-3 px-3 py-2 text-sm font-bold text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-slate-300">
                                            <span className="material-symbols-outlined text-xl opacity-70">person</span>
                                            Client Login
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="xl:hidden p-2 text-primary dark:text-white"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="xl:hidden bg-white dark:bg-background-dark border-t border-primary/10 dark:border-white/10 px-4 py-6 space-y-4 shadow-xl">
                    <Link to="/" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Home</Link>
                    <Link to="/crew-management" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Crew management</Link>
                    <Link to="/about" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Procurement Marketplace</Link>
                    <Link to="/finance" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Payroll & Compliance</Link>
                    <Link to="/training" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Training & Analytics</Link>
                    <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Contact Us</Link>
                    <Link to="/it-solutions" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">IT Solutions</Link>
                    <Link to="/careers" onClick={() => setIsOpen(false)} className="block text-base font-bold text-primary dark:text-white">Careers</Link>
                    <button
                        onClick={() => {
                            setIsOpen(false);
                            setShowTrackModal(true);
                        }}
                        className="flex items-center gap-2 text-base font-bold text-primary-600"
                    >
                        <span className="material-symbols-outlined">search</span>
                        Track Application
                    </button>

                    <div className="pt-6 border-t border-gray-100 space-y-6">
                        {/* Crewdex Login Mobile */}
                        <div>
                            <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] mb-4 pl-1">Crewdex Login</p>
                            <div className="space-y-4">
                                <Link to="/admin/login" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-xl opacity-70">admin_panel_settings</span>
                                    Admin Login
                                </Link>
                                <Link to="/client/login" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-xl opacity-70">person</span>
                                    Client Login
                                </Link>
                                <Link to="/vessel/login" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-xl opacity-70">sailing</span>
                                    Vessel Login
                                </Link>
                            </div>
                        </div>

                        {/* Procurement Login Mobile */}
                        <div>
                            <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] mb-4 pl-1">Procurement Login</p>
                            <div className="space-y-4">
                                <Link to="#" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-xl opacity-70">admin_panel_settings</span>
                                    Admin Login
                                </Link>
                                <Link to="#" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-xl opacity-70">storefront</span>
                                    Vendor Login
                                </Link>
                                <Link to="#" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-sm font-bold text-gray-600 dark:text-slate-300">
                                    <span className="material-symbols-outlined text-xl opacity-70">person</span>
                                    Client Login
                                </Link>
                            </div>
                        </div>
                    </div>

                    <Link to="/register" onClick={() => setIsOpen(false)} className="block w-full px-6 py-3 bg-gradient-to-r from-primary-400 to-primary-600 text-white font-bold rounded-xl mt-6 text-center shadow-lg shadow-primary/20">
                        Register Now
                    </Link>
                </div>
            )}
            {/* Track Application Modal */}
            <Modal
                isOpen={showTrackModal}
                onClose={handleCloseTrackModal}
                title="Track Application Status"
                size="lg"
            >
                <div className="space-y-6">
                    {/* Search Form */}
                    <div>
                        <label htmlFor="trackCrewId" className="block text-sm font-medium text-gray-700 mb-2 font-bold">
                            Crew ID
                        </label>
                        <div className="flex gap-2">
                            <input
                                id="trackCrewId"
                                type="text"
                                value={trackCrewId}
                                onChange={(e) => setTrackCrewId(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleTrackApplication()}
                                placeholder="Enter your Crew ID"
                                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                            />
                            <button
                                onClick={handleTrackApplication}
                                disabled={trackLoading}
                                className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-primary/20 transition-all"
                            >
                                {trackLoading ? (
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                ) : (
                                    <>
                                        <Search className="h-5 w-5" />
                                        <span>Track</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Error Message */}
                    {trackError && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                            <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                            <p className="text-red-700 text-sm font-medium">{trackError}</p>
                        </div>
                    )}

                    {/* Application Details */}
                    {trackCrewData && (
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                            {/* Status Header */}
                            <div
                                className="px-6 py-8 text-center"
                                style={{ backgroundColor: `${trackCrewData.statusColor}10` }}
                            >
                                <div className="flex justify-center mb-4 scale-125">
                                    {getStatusIcon(trackCrewData.status)}
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-2">
                                    {trackCrewData.statusLabel}
                                </h3>
                                <p className="text-slate-600 font-medium">{trackCrewData.statusDescription}</p>
                            </div>

                            {/* Application Information */}
                            <div className="p-6 bg-white border-t border-slate-100">
                                <h4 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">info</span>
                                    Application Details
                                </h4>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {[
                                        { icon: User, label: 'Full Name', value: trackCrewData.fullName, color: 'bg-blue-50 text-blue-600' },
                                        { icon: Briefcase, label: 'Rank', value: trackCrewData.rank, color: 'bg-emerald-50 text-emerald-600' },
                                        { icon: MapPin, label: 'Nationality', value: trackCrewData.nationality, color: 'bg-purple-50 text-purple-600' },
                                        { icon: Calendar, label: 'Availability', value: formatDate(trackCrewData.availabilityDate), color: 'bg-orange-50 text-orange-600' },
                                        { icon: Calendar, label: 'Submitted On', value: formatDate(trackCrewData.submittedAt), color: 'bg-slate-50 text-slate-600' },
                                        { icon: Search, label: 'Crew ID', value: trackCrewData.crewId, color: 'bg-indigo-50 text-indigo-600', mono: true }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4 p-4 rounded-xl border border-slate-50 hover:border-slate-100 hover:bg-slate-50/50 transition-all">
                                            <div className={`p-2.5 rounded-lg ${item.color}`}>
                                                <item.icon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                                                <p className={`text-sm font-bold text-slate-900 ${item.mono ? 'font-mono' : ''}`}>{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Footer Note */}
                            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
                                <span className="material-symbols-outlined text-base">support_agent</span>
                                <span>Support: <a href="mailto:crewing@charterfleetmarine.com.au" className="text-primary font-bold hover:underline">crewing@charterfleetmarine.com.au</a></span>
                            </div>
                        </div>
                    )}
                </div>
            </Modal>
        </header>
    );
};

export default Navbar;
