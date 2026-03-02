import FeaturesSection from "../components/FeaturesSection";

export default function CrewManagementPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark">
            {/* Hero / Header Section for the page */}
            <div className="py-12 lg:py-16 bg-gradient-to-b from-white to-background-light dark:from-background-dark dark:to-background-dark">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="flex flex-col gap-8 flex-1 text-center lg:text-left">
                        <div className="flex flex-col gap-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest w-fit mx-auto lg:mx-0">
                                Professional Fleet Solutions
                            </span>
                            <h1 className="text-primary dark:text-white text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter">
                                Advanced <span className="text-primary/60 dark:text-white/60">Crew Management</span> System
                            </h1>
                            <p className="text-primary/70 dark:text-slate-400 text-lg lg:text-xl font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                                Empower your maritime operations with a high-end, digital ecosystem designed for global fleet coordination, compliance tracking, and crew welfare.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                        <div className="relative group animate-float">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div
                                className="relative aspect-video rounded-xl bg-cover bg-center shadow-2xl overflow-hidden border border-white/20"
                                style={{ backgroundImage: 'url("/images/crew_visual_planner.jpg")' }}
                            >
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            </div>

            {/* The main features section requested by user */}
            <FeaturesSection includeFeatures={[
                'Sign On / Off Records',
                'Crew Visual Planner',
                'Documents Storage & Controlling',
                'Record on Rehire / Returnees',
                'Crew Swap Management',
                'Payroll & Allotments'
            ]} />

            {/* Additional info section to make it look premium */}
            <section className="py-16 bg-white dark:bg-background-dark border-t border-primary/5">
                <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative group overflow-hidden rounded-[2rem] shadow-2xl border border-primary/5 aspect-square lg:aspect-video lg:order-1 order-2">
                            <img
                                src="/images/Crewmanagement.jpeg"
                                alt="Crew Management Dashboard"
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                        <div className="space-y-6 lg:order-2 order-1">
                            <h2 className="text-3xl lg:text-4xl font-black text-primary dark:text-white leading-tight">
                                Optimized for Global Fleet Operations
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                                Our crew management module isn't just a database. It's an active operational tool that anticipates your needs, tracks complex rotations, and ensures you're never out of compliance with international maritime laws.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { icon: 'shield_person', title: 'MLC Compliant', desc: 'Auto-tracking for rest hours' },
                                    { icon: 'history', title: 'Real-time sync', desc: 'Vessel to shore data' },
                                    { icon: 'cloud_done', title: 'Digital Vault', desc: 'Secure document storage' },
                                    { icon: 'analytics', title: 'Smart Analytics', desc: 'Predictive crew planning' }
                                ].map((item, idx) => (
                                    <div key={idx} className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                                        <span className="material-symbols-outlined text-primary mb-2">{item.icon}</span>
                                        <h4 className="font-bold text-primary dark:text-white text-sm">{item.title}</h4>
                                        <p className="text-xs text-slate-500">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
