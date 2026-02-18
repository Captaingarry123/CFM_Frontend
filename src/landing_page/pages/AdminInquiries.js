import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminInquiries = () => {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchInquiries = async () => {
            try {
                const response = await fetch('/api/inquiries');
                if (!response.ok) {
                    throw new Error('Failed to fetch inquiries');
                }
                const data = await response.json();
                setInquiries(data);
            } catch (err) {
                setError('Could not load inquiries. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchInquiries();
    }, []);

    const handleLogout = () => {
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-primary dark:text-white">Admin Dashboard</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage all incoming inquiries</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="px-6 py-2.5 bg-primary/10 text-primary dark:text-white rounded-xl font-semibold hover:bg-primary/20 transition-all"
                    >
                        Logout
                    </button>
                </div>

                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin size-10 border-4 border-primary border-t-transparent rounded-full"></div>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-6 py-4 rounded-2xl">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-primary/5 dark:bg-white/5">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-primary dark:text-white uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-primary dark:text-white uppercase tracking-wider">Company</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-primary dark:text-white uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-primary dark:text-white uppercase tracking-wider">Inquiry Type</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-primary dark:text-white uppercase tracking-wider">Message</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-primary dark:text-white uppercase tracking-wider">Date</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-primary/5 dark:divide-white/5">
                                    {inquiries.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500">
                                                No inquiries found.
                                            </td>
                                        </tr>
                                    ) : (
                                        inquiries.map((inquiry, index) => (
                                            <tr key={index} className="hover:bg-primary/5 dark:hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 text-sm font-medium text-primary dark:text-white">{inquiry.name}</td>
                                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{inquiry.company}</td>
                                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{inquiry.email}</td>
                                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{inquiry.inquiry}</td>
                                                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300 max-w-xs truncate">{inquiry.message}</td>
                                                <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                                                    {new Date(inquiry.createdAt).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminInquiries;
