import { Link, useNavigate } from "react-router-dom";

const Footer = () => {
    const navigate = useNavigate();

    return (
        <footer className="bg-gradient-to-b from-[#0d1d31] to-[#091623] pt-12 pb-8 border-t border-white/5 overflow-hidden relative">
            {/* Subtle glow effect - softened */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -translate-y-1/2"></div>

            <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                    <div>
                        <div className="flex items-center mb-4">
                            <img src="/Crewdex.png?v=1" alt="Crewdex Logo" className="h-10 w-auto brightness-0 invert opacity-80 hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-slate-400 max-w-xs mb-6 leading-relaxed opacity-90">
                            The world&apos;s leading maritime crew planning and management ecosystem. Built for trust and scale.
                        </p>
                        <div className="flex gap-4">
                            <a className="size-10 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all border border-white/10" href="mailto:support@crewdex.com.au" aria-label="Email">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                            </a>
                            <a className="size-10 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all border border-white/10" href="#" aria-label="Twitter">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                            </a>
                            <a className="size-10 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all border border-white/10" href="#" aria-label="LinkedIn">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a className="size-10 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all border border-white/10" href="#" aria-label="Instagram">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h5 className="font-bold text-white mb-4 uppercase tracking-[0.2em] text-[10px]">Contact Us</h5>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-slate-500 text-sm mt-1">location_on</span>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    12 Maranoa St, Paramatta Park<br />Cairns, Australia.
                                </p>
                            </div>
                            <div>
                                <h6 className="font-semibold text-white mb-2 text-sm flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">mail</span>
                                    Email Us
                                </h6>
                                <a href="mailto:support@crewdex.com" className="text-slate-400 text-sm hover:text-white transition-colors pl-7">
                                    support@crewdex.com.au
                                </a>
                                <p className="text-slate-500 text-[10px] mt-1 pl-7 uppercase tracking-wider font-medium">
                                    Response within 24 hours
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-medium uppercase tracking-widest text-slate-500">
                    <p>© 2026 Crewdex Maritime Systems Inc. All rights reserved.</p>
                    <div className="flex items-center gap-8">
                        <button
                            type="button"
                            onDoubleClick={() => navigate('/admin/login')}
                            className="h-6 w-6 rounded-sm bg-transparent"
                            aria-label="Admin login shortcut"
                            title="Admin shortcut"
                        />
                        <Link className="hover:text-white transition-colors" to="#">Privacy Policy</Link>
                        <Link className="hover:text-white transition-colors" to="#">Terms of Service</Link>
                        <Link className="hover:text-white transition-colors" to="#">Cookie Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
