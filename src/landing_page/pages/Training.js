export default function Training() {
    return (
        <main className="max-w-7xl mx-auto px-6 py-12 bg-background-light dark:bg-background-dark">
            {/* Hero Section */}
            <section className="grid lg:grid-cols-2 gap-12 items-center mb-24">
                <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                        <img src="/images/logoo.jpeg" alt="Crewdex Logo" className="h-12 w-auto" />
                    </div>
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary dark:text-white dark:bg-white/10 text-xs font-bold uppercase tracking-widest border border-primary/10 dark:border-white/10">
                        Enterprise Solutions
                    </span>
                    <h2 className="text-5xl lg:text-6xl font-display font-medium leading-[1.1] text-primary dark:text-white">
                        Unified Maritime Excellence: Training &amp; Intelligence
                    </h2>
                    <p className="text-lg text-primary/70 dark:text-white/70 max-w-xl leading-relaxed">
                        Empower your crew with STCW tracking, advanced recruitment workflows, and data-driven business intelligence in one navy-themed corporate suite.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <button className="h-12 px-8 rounded-lg bg-primary text-white font-bold hover:shadow-lg transition-all">
                            Start Onboarding
                        </button>
                        <button className="h-12 px-8 rounded-lg border border-primary/20 dark:border-white/20 text-primary dark:text-white font-bold hover:bg-primary/5 transition-all flex items-center gap-2">
                            <span className="material-symbols-outlined text-xl">play_circle</span> View Platform Tour
                        </button>
                    </div>
                </div>
                <div className="relative group">
                    <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-2xl group-hover:bg-primary/10 transition-all"></div>
                    <div className="relative rounded-xl overflow-hidden shadow-2xl border border-primary/10 dark:border-white/10 aspect-video bg-primary">
                        <img
                            className="w-full h-full object-cover opacity-90"
                            alt="Corporate office with maritime dashboard data visualization"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAbNYWiLRNzvmWzdbn8m04P2vxc1s9UX74A1vkQBuz4WYK--nTMsaZ1au5RvxHO-Sewckzd0ltmgJUStMXF8m2JDXxXs6A48MhdTEbP02XjXnZLUiTUk896PTeJBKvigODE3RPolr6kYhbQN6GbYnopH1WbITubU_3F9e41wFusup9cQAdyGbKjwAs-EiAhDS2YYWeR4rJYFO_5APUY3hBs35e4Z0QhaP93jkwuAmedvlMmFgdnt4KENTR5pPotpgRByyXR_Jsif8a"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 text-white">
                            <p className="text-sm font-medium opacity-80">Fleet Readiness Overview</p>
                            <p className="text-xl font-bold">98.4% Compliance Rate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Training & LMS */}
            <section className="mb-24 scroll-mt-24" id="training">
                <div className="flex flex-col lg:flex-row items-end justify-between mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h3 className="text-3xl font-display font-medium text-primary dark:text-white mb-4">Training &amp; LMS</h3>
                        <p className="text-primary/70 dark:text-white/70 leading-relaxed">
                            Automated STCW tracking and professional development pathways. Stay compliant with cloud-based certification management and automated expiry alerts.
                        </p>
                    </div>
                    <button className="text-primary dark:text-white font-bold text-sm flex items-center gap-2 border-b-2 border-primary/20 pb-1 hover:border-primary transition-all whitespace-nowrap">
                        Explore LMS Modules <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATDtizv0e6TlFklTz5yzxhoB_epLmEVTrAMxPBcCSqMcejwD5n9s3rKzGh5M-bMtpI5aof29ZQLejRIMUerF8t1tnGWxzYjIViooK3KRw3CnxPe6ShU72Z3lRMnWqju5z4UvZOTBdjh61L6YKgw-7NM0bAMzMOJL6ZTV8lZWXYwx0qSt84R-zpkGirvli57kYrJv_tR_9Ms5cJpiacygauCzHRmEm6JUQUXbFYiemhJ4yAcfaKRYnEesCQ1GMvZ-ChE613KnNhdrpH",
                            alt: "Merchant navy cadet training simulation center",
                            icon: "school", tag: "E-Learning",
                            title: "Automated Expiry Alerts",
                            desc: "Real-time tracking of STCW certificates with proactive 90-day renewal notifications.",
                            extra: <><div className="w-full bg-primary/5 h-1.5 rounded-full overflow-hidden"><div className="bg-primary h-full w-[85%]"></div></div><p className="text-[10px] mt-2 font-bold text-primary/40 dark:text-white/40 uppercase">Global Compliance Progress: 85%</p></>
                        },
                        {
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-6DG15klwLNKWAJC31LjR7bHqcv7297to3BaA2KayEpbl13HPqu4R1OSFCRfVDMt5J4fZcs_wWx4r7K56W2M-p0HlxKsMfOA3dMfdK0-TMoTGpV5pgXaAKDPjB2fvs8lSRRQMq9CedDS6QbsukwjJm4dcIAccrgFJPEDsH_uN12taDyOAdQblKmVjx6x0xfcWdufd2DTU1KL8gx5c6CaZvAVJmKAV1-i7F0MHKHPH82xkHQTCt1wrocoASskqR2lc9M7oQULg4KYy",
                            alt: "Coding and data tracking interface for maritime systems",
                            icon: "history_edu", tag: "Standards",
                            title: "STCW Watchkeeping",
                            desc: "Verified digital logbooks for bridge and engine room watchkeeping hours.",
                            extra: <div className="flex items-center gap-2 text-primary dark:text-white"><span className="material-symbols-outlined text-sm">check_circle</span><span className="text-xs font-semibold">IMO Regulatory Ready</span></div>
                        },
                        {
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDALS2iCMuroFW2MKcw1PHzK9ZjNC4LGv-6winuDVDBM_7wvmIt4JcGC_V6eCVTMPSynV6qLuwRLluAGJFMDCsuczPrNr9ha-9t8YNXxDJE_lmHpM-Bd0ZtNtwjy_HqsaR8KwyhRZ0T5no5ZkWNK0ha4In1OOCri8oYeD0TXqgHm84Jmf3SnncNorNuuX5aZsgGPl1YkXeo42y2fDjj5dIVsJ8UrVOQ2WpGLLhQc_ZH6Z3iKvESeMXwRN99vrFFEz13Zuaa12VIWAn6",
                            alt: "Remote learning dashboard for maritime crew",
                            icon: "cloud_done", tag: "Accessibility",
                            title: "Cloud Offline Support",
                            desc: "Downloadable modules for completion during transit with auto-sync upon port arrival.",
                            extra: <button className="w-full py-2 bg-primary/5 hover:bg-primary/10 rounded font-bold text-xs transition-colors text-primary dark:text-white">Manage Offline Assets</button>
                        }
                    ].map((card, i) => (
                        <div key={i} className="group bg-white dark:bg-slate-800 rounded-xl border border-primary/10 dark:border-white/10 overflow-hidden hover:shadow-xl transition-all">
                            <div className="h-48 overflow-hidden">
                                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={card.alt} src={card.img} />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="material-symbols-outlined text-primary dark:text-white text-xl">{card.icon}</span>
                                    <span className="text-xs font-bold text-primary/50 dark:text-white/50 uppercase tracking-tighter">{card.tag}</span>
                                </div>
                                <h4 className="font-bold text-lg mb-2 text-primary dark:text-white">{card.title}</h4>
                                <p className="text-sm text-primary/60 dark:text-white/60 leading-relaxed mb-4">{card.desc}</p>
                                {card.extra}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Specialized Training Modules */}
            <section className="py-24 bg-slate-900 overflow-hidden relative">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-widest border border-orange-500/20 mb-4">
                            Tailored For Every Role
                        </span>
                        <h3 className="text-3xl md:text-4xl font-display font-medium text-white mb-4">
                            Specialized Modules
                        </h3>
                        <p className="text-white/60 max-w-2xl mx-auto text-lg">
                            Targeted learning pathways designed for specific maritime functions and career stages.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {/* Row 1: 3 Items */}
                        <div className="flex flex-col sm:flex-row gap-6 items-start p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full lg:w-[calc(33.33%-1rem)]">
                            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-white/10 border border-white/10 shadow-lg">
                                <img src="/images/Crew_Swap_management.jpg" alt="Deck Officers" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-orange-400 mb-2 group-hover:text-orange-300 transition-colors">Deck Officers</h4>
                                <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                                    Navigation, cargo handling, and bridge resource management modules tailored for senior ranks.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 items-start p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full lg:w-[calc(33.33%-1rem)]">
                            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-white/10 border border-white/10 shadow-lg">
                                <img src="/images/equipment_records.jpg" alt="Engineering Crew" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-orange-400 mb-2 group-hover:text-orange-300 transition-colors">Engineering Crew</h4>
                                <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                                    Technical training on propulsion systems, electrical maintenance, and troubleshooting.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 items-start p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full lg:w-[calc(33.33%-1rem)]">
                            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-white/10 border border-white/10 shadow-lg">
                                <img src="/images/Documents_storage.jpg" alt="Port Operations" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-orange-400 mb-2 group-hover:text-orange-300 transition-colors">Port Operations</h4>
                                <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                                    Logistics coordination and regulatory compliance training for shore-based staff.
                                </p>
                            </div>
                        </div>

                        {/* Row 2: 2 Items Centered */}
                        <div className="flex flex-col sm:flex-row gap-6 items-start p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full lg:w-[calc(33.33%-1rem)]">
                            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-white/10 border border-white/10 shadow-lg">
                                <img src="/images/skynav.jpg" alt="Safety Inspectors" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-orange-400 mb-2 group-hover:text-orange-300 transition-colors">Safety Inspectors</h4>
                                <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                                    Specialized courses on ISPS code, risk assessment, and incident investigation techniques.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 items-start p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full lg:w-[calc(33.33%-1rem)]">
                            <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-white/10 border border-white/10 shadow-lg">
                                <img src="/images/inventory_management.jpg" alt="Fleet Managers" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-orange-400 mb-2 group-hover:text-orange-300 transition-colors">Fleet Managers</h4>
                                <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                                    Strategic leadership training focused on operational efficiency and crew performance analytics.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mb-24 py-16 bg-background-light dark:bg-slate-900/50 rounded-3xl text-center px-6">
                <h3 className="text-4xl font-display font-medium text-primary dark:text-white mb-6">Ready to Modernize Your Fleet?</h3>
                <p className="text-primary/70 dark:text-white/70 max-w-xl mx-auto mb-10 text-lg leading-relaxed">

                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="h-14 px-10 rounded-xl bg-primary text-white font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all">Schedule a Demo</button>
                    <button className="h-14 px-10 rounded-xl border border-primary/20 dark:border-white/20 bg-white dark:bg-transparent text-primary dark:text-white font-bold text-lg hover:bg-primary/5 transition-all">Contact Sales</button>
                </div>
            </section>
        </main>
    );
}
