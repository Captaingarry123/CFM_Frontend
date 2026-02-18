import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md dark:bg-background-dark/80 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className="flex items-center">
                        <img src="/images/Logo.png" alt="Crewdex Logo" className="h-12 w-auto" />
                    </Link>

                    <nav className="hidden md:flex items-center gap-10">
                        <Link to="/" className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors dark:text-slate-300">
                            Home
                        </Link>
                        <Link to="/about" className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors dark:text-slate-300">
                            Procurement Marketplace
                        </Link>
                        <Link to="/finance" className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors dark:text-slate-300">
                            Payroll &amp; Compliance
                        </Link>
                        <Link to="/training" className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors dark:text-slate-300">
                            Training &amp; Analytics
                        </Link>

                        {/* More Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-1 text-sm font-semibold text-primary/70 hover:text-primary transition-colors dark:text-slate-300">
                                More <span className="material-symbols-outlined text-sm">expand_more</span>
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-background-dark border border-primary/10 dark:border-white/10 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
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

                    <div className="flex items-center gap-4">
                        <Link to="/register" className="hidden lg:block text-sm font-bold text-primary dark:text-white hover:text-primary/70 transition-colors">
                            Register
                        </Link>
                        <Link to="/contact" className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                            Request Demo
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-primary dark:text-white"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-background-dark border-t border-primary/10 dark:border-white/10 px-4 py-4 space-y-4">
                    <Link to="/" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">Home</Link>
                    <Link to="/about" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">Procurement Marketplace</Link>
                    <Link to="/finance" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">Payroll &amp; Compliance</Link>
                    <Link to="/training" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">Training &amp; Analytics</Link>
                    <Link to="/it-solutions" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">IT Solutions</Link>
                    <Link to="/careers" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">Careers</Link>
                    <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-sm font-semibold text-primary dark:text-white">Contact Us</Link>
                    <Link to="/register" onClick={() => setIsOpen(false)} className="block w-full px-6 py-2 bg-primary text-white font-bold rounded-lg mt-4 text-center">Register</Link>
                </div>
            )}
        </header>
    );
};

export default Navbar;
