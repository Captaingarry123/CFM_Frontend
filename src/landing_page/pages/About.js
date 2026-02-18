import FeaturesSection from "../components/FeaturesSection";

export default function About() {
    return (
        <div className="bg-background-light dark:bg-background-dark text-primary">
            {/* Hero Section */}
            <div className="px-6 lg:px-40 py-16 lg:py-24 bg-gradient-to-b from-white to-background-light dark:from-background-dark dark:to-background-dark">
                <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-12">
                    <div className="flex flex-col gap-8 flex-1">
                        <div className="flex flex-col gap-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest w-fit">
                                Maritime Innovation
                            </span>
                            <h1 className="text-primary dark:text-white text-5xl lg:text-7xl font-black leading-[1.1] tracking-tighter">
                                Introducing <span className="text-primary/60 dark:text-white/60">CrewDex</span> Procurement Marketplace
                            </h1>
                            <p className="text-primary/70 dark:text-slate-400 text-lg lg:text-xl font-normal leading-relaxed max-w-xl">
                                Modernizing maritime supply chains with high-end digital solutions for ship owners and vendors worldwide. Streamline every transaction with professional-grade transparency.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-base font-bold shadow-xl shadow-primary/20 hover:translate-y-[-2px] transition-all">
                                Explore Marketplace
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                        <div className="relative group animate-float">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                            <div
                                className="relative aspect-video rounded-xl bg-cover bg-center shadow-2xl overflow-hidden border border-white/20"
                                style={{ backgroundImage: 'url("/images/procurement.png")' }}
                            >
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <FeaturesSection excludeFeatures={[
                'Sign On / Off Records',
                'Crew Visual Planner',
                'Documents Storage & Controlling',
                'Record on Rehire / Returnees',
                'Crew Swap Management',
                'Payroll & Allotments'
            ]} />

            {/* 7-Step Timeline */}
            <section className="px-6 lg:px-40 py-24 bg-background-light dark:bg-slate-900/50">
                <div className="max-w-[1200px] mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-primary dark:text-white text-4xl font-black mb-4">How It Works: Our 7-Step Process</h2>
                        <p className="text-primary/60 dark:text-slate-400 max-w-xl mx-auto">
                            A seamless journey from initial request to final payment, managed entirely within the CrewDex ecosystem.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-primary/10 -translate-y-1/2 hidden lg:block"></div>
                        <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 relative z-10">
                            {[
                                { num: 1, title: 'Request Quote', desc: 'Submit your vessel requirements and specs.' },
                                { num: 2, title: 'Vendor Match', desc: 'Our system alerts relevant verified suppliers.' },
                                { num: 3, title: 'Negotiation', desc: 'Smart tools help you get the best terms.' },
                                { num: 4, title: 'Order Placement', desc: 'Digital confirmation and secure contract generation.' },
                                { num: 5, title: 'Live Tracking', desc: 'Monitor logistics and estimated arrival times.' },
                                { num: 6, title: 'Final Payment', desc: 'Streamlined invoicing and automated settlement.' },
                                { num: 7, title: 'Delivery', desc: 'Verified delivery on board the vessel.' },
                            ].map((step) => (
                                <div key={step.num} className="flex flex-col items-center text-center group">
                                    <div className="size-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl mb-6 shadow-xl group-hover:scale-110 transition-all">
                                        {step.num}
                                    </div>
                                    <h4 className="font-bold text-primary dark:text-white mb-2">{step.title}</h4>
                                    <p className="text-xs text-primary/60 dark:text-slate-400 leading-tight">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Models Section */}
            <section className="px-6 lg:px-40 py-24 bg-white dark:bg-background-dark">
                <div className="max-w-[1200px] mx-auto">
                    <div className="flex flex-col gap-16">
                        <div className="max-w-4xl">
                            <h2 className="text-primary dark:text-white text-4xl lg:text-5xl font-black mb-8 leading-tight">
                                <img src="/images/Logo.png" alt="CrewDex Logo" className="inline-block h-12 w-auto mr-4 mb-2" /> Flexible &amp; Structured Payment Models for Marine Procurement
                            </h2>
                            <div className="space-y-6 text-lg text-primary/70 dark:text-slate-400 leading-relaxed">
                                <p>
                                    At Crewdex, we understand that marine procurement does not operate like standard retail transactions.
                                    Vessels run on strict operational schedules, drydock timelines, charter commitments, and budget cycles that often do not align with immediate payment requirements.
                                </p>
                                <p>
                                    Unexpected breakdowns, urgent spare part replacements, and offshore deployment schedules demand procurement flexibility — without compromising financial control.
                                    To support shipowners and fleet operators, we provide secure and structured payment options designed specifically for the marine industry.
                                </p>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: 'bolt', title: 'Immediate Settlement', desc: 'For urgent and fast-track procurement requirements where rapid dispatch is critical.', badge: null },
                                { icon: 'calendar_today', title: 'Net 15 / Net 30', desc: 'Approved clients may operate under structured credit terms aligned with their internal accounting and fleet payment cycles.', badge: 'Subject to Approval' },
                                { icon: 'account_balance_wallet', title: 'Structured Deferred Payment', desc: 'For selected and verified clients, we offer deferred payment models that allow procurement continuity while maintaining disciplined financial governance.', badge: 'Approved Clients Only' },
                            ].map((card) => (
                                <div key={card.title} className="p-8 rounded-2xl border border-primary/10 bg-slate-50 dark:bg-slate-800/50 dark:border-white/5 hover:border-primary/30 transition-all group">
                                    <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                                        <span className="material-symbols-outlined">{card.icon}</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-primary dark:text-white mb-4">{card.title}</h4>
                                    <p className="text-primary/60 dark:text-slate-400 text-sm leading-relaxed">
                                        {card.badge && <span className="font-bold text-primary opacity-60 dark:text-white mb-2 block">{card.badge}</span>}
                                        {card.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-primary/5 dark:bg-white/5 rounded-3xl p-8 lg:p-12 border border-primary/10 dark:border-white/10">
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="size-10 rounded-lg bg-primary text-white flex items-center justify-center">
                                            <span className="material-symbols-outlined">lock</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary dark:text-white">Secure &amp; Controlled Transaction Framework</h3>
                                    </div>
                                    <p className="text-primary/70 dark:text-slate-400 mb-8">
                                        Every procurement request processed through our platform follows a structured internal verification and approval workflow. This ensures:
                                    </p>
                                    <ul className="grid sm:grid-cols-1 gap-4">
                                        {[
                                            "Transparent pricing with clearly defined billing terms",
                                            "Admin-level validation before order confirmation",
                                            "Vendor confirmation prior to dispatch",
                                            "Documentation control and invoice tracking",
                                            "Structured payment milestone monitoring"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-primary dark:text-white text-xl">check_circle</span>
                                                <span className="font-medium text-primary/80 dark:text-slate-300">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="space-y-6">
                                    <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-primary/5">
                                        <h4 className="text-xl font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">sailing</span>
                                            Designed for Shipowners &amp; Fleet Operators
                                        </h4>
                                        <p className="text-primary/60 dark:text-slate-400 text-sm leading-relaxed mb-6">
                                            We recognize that procurement in the maritime sector must balance three critical factors:
                                        </p>
                                        <div className="flex flex-col gap-3">
                                            {['Operational urgency', 'Financial governance', 'Vendor reliability'].map((item) => (
                                                <div key={item} className="flex items-center gap-2 px-3 py-2 bg-primary/5 dark:bg-white/5 rounded-lg">
                                                    <span className="size-2 rounded-full bg-primary"></span>
                                                    <span className="text-sm font-bold text-primary dark:text-white uppercase tracking-wider">{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-sm font-bold text-primary/80 dark:text-white text-center leading-relaxed">
                                        Crewdex delivers procurement solutions that align with the operational realities of modern fleet management — combining flexibility, control, and accountability in one streamlined digital platform.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Grid */}
            <section className="px-6 lg:px-40 py-24 bg-white dark:bg-background-dark">
                <div className="max-w-[1200px] mx-auto">
                    <div className="bg-primary rounded-2xl p-12 lg:p-20 text-white overflow-hidden relative">
                        <div className="relative z-10">
                            <h2 className="text-3xl lg:text-5xl font-black mb-12 text-center">Why Ship Owners Choose CrewDex</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                {[
                                    { icon: 'speed', title: 'Operational Efficiency', desc: 'Reduce procurement lead times by up to 40% through automated workflows and direct communication.' },
                                    { icon: 'savings', title: 'Cost Optimization', desc: 'Leverage bulk purchasing power and AI insights to lower operational expenditures across the fleet.' },
                                    { icon: 'visibility', title: 'Total Transparency', desc: 'Audit-ready trails for every transaction. No more hidden fees or unverified middle-men.' },
                                    { icon: 'security', title: 'Vendor Reliability', desc: 'Access a pre-vetted network of global suppliers with peer-reviewed performance history.' },
                                ].map((item) => (
                                    <div key={item.title} className="flex gap-6">
                                        <span className="material-symbols-outlined text-4xl text-white/40 shrink-0">{item.icon}</span>
                                        <div>
                                            <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                                            <p className="text-white/70 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="absolute -bottom-24 -right-24 size-96 bg-white/5 rounded-full blur-3xl"></div>
                        <div className="absolute -top-24 -left-24 size-96 bg-primary/5 rounded-full blur-3xl border border-white/10"></div>
                    </div>
                </div>
            </section>

            {/* Digital Inventory Management */}
            <section className="px-6 lg:px-40 py-24 mb-24">
                <div className="max-w-[1200px] mx-auto">
                    <div className="bg-primary text-white rounded-2xl p-10 lg:p-16 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[-15deg] translate-x-12"></div>
                        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-4xl font-display font-medium mb-6">Digital Inventory Management</h3>
                                <p className="text-white/70 leading-relaxed mb-8">
                                    Stop losing track of physical assets. Our digital inventory module provides real-time tracking of PPE, uniforms, and specialized working gear across your entire fleet.
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <h5 className="text-2xl font-bold">5,500+</h5>
                                        <p className="text-xs text-white/50 font-medium uppercase tracking-widest mt-1">Items Tracked</p>
                                    </div>
                                    <div>
                                        <h5 className="text-2xl font-bold">12 Vessels</h5>
                                        <p className="text-xs text-white/50 font-medium uppercase tracking-widest mt-1">Active Hubs</p>
                                    </div>
                                </div>
                                <button className="mt-10 h-12 px-8 rounded-lg bg-white text-primary font-bold hover:bg-white/90 transition-all">
                                    Audit Inventory
                                </button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { icon: 'apparel', label: 'PPE Kits - Type B', stock: 'Stock: 420 Units', badge: 'Optimized', badgeColor: 'text-accent-success' },
                                    { icon: 'chef_hat', label: 'Safety Helmets', stock: 'Stock: 12 Units', badge: 'Low Stock', badgeColor: 'text-accent-warning' },
                                    { icon: 'radio', label: 'Comms Devices', stock: 'Stock: 85 Units', badge: 'Optimized', badgeColor: 'text-accent-success' },
                                ].map((item) => (
                                    <div key={item.label} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="size-12 rounded bg-white/20 flex items-center justify-center">
                                                <span className="material-symbols-outlined">{item.icon}</span>
                                            </div>
                                            <div>
                                                <p className="font-bold">{item.label}</p>
                                                <p className="text-xs text-white/60">{item.stock}</p>
                                            </div>
                                        </div>
                                        <span className={`text-xs font-bold ${item.badgeColor} bg-white px-2 py-1 rounded`}>{item.badge}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="px-6 lg:px-40 py-20 bg-background-light dark:bg-slate-900/50 text-center">
                <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
                    <h2 className="text-primary dark:text-white text-4xl font-black leading-tight">
                        Ready to Modernize Your Fleet&apos;s Procurement?
                    </h2>
                    <p className="text-primary/70 dark:text-slate-400 text-lg">
                        Join hundreds of ship owners who have switched to a smarter, digital-first approach with CrewDex.
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-primary text-white font-bold px-10 py-4 rounded-lg hover:shadow-xl transition-all">
                            Get Started Today
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
