import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email === 'admin@gmail.com' && password === 'Admin@123') {
            navigate('/admin/inquiries');
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
            <div className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-2xl w-full max-w-md">
                <div className="text-center mb-8">
                    <img src="/images/Logo.png" alt="Crewdex Logo" className="h-12 w-auto mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-primary dark:text-white">Admin Login</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Access the Crewdex admin panel</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-primary dark:text-white mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-primary/20 dark:border-white/10 bg-background-light dark:bg-slate-700 text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="admin@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-primary dark:text-white mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-primary/20 dark:border-white/10 bg-background-light dark:bg-slate-700 text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    {error && (
                        <p className="text-red-500 text-sm font-medium">{error}</p>
                    )}
                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
