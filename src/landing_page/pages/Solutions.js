const solutions = [
    {
        title: "Strategic Manning",
        description: "Optimize your crew deployment with AI-powered matching and predictive analytics.",
        features: ["AI-powered crew matching", "Predictive deployment analytics", "Global talent pool access", "Compliance automation"],
        icon: "groups"
    },
    {
        title: "Global Disbursements",
        description: "Seamless multi-currency payroll and allotment management across 150+ countries.",
        features: ["Multi-currency processing", "Automated allotments", "Real-time exchange rates", "Tax compliance engine"],
        icon: "payments"
    },
    {
        title: "Regulatory Shield",
        description: "Stay ahead of maritime regulations with automated compliance tracking and alerts.",
        features: ["STCW compliance tracking", "MLC 2006 adherence", "Automated expiry alerts", "Audit-ready documentation"],
        icon: "shield"
    }
];

export default function Solutions() {
    return (
        <main className="max-w-7xl mx-auto px-6 py-16 bg-background-light dark:bg-background-dark">
            <section className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary dark:text-white dark:bg-white/10 text-xs font-bold uppercase tracking-widest border border-primary/10 dark:border-white/10 mb-6">
                    <span className="material-symbols-outlined text-sm">anchor</span>
                    Maritime Solutions
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold font-display text-primary dark:text-white leading-[1.1] mb-6">
                    End-to-End <span className="text-primary/50 dark:text-white/40 italic font-medium">Maritime</span> Solutions
                </h1>
                <p className="text-lg text-primary/70 dark:text-white/70 max-w-2xl mx-auto leading-relaxed">
                    Comprehensive crew management solutions designed for the complexities of modern maritime operations.
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {solutions.map((solution, index) => (
                    <div key={index} className="bg-white dark:bg-primary/20 p-8 rounded-2xl border border-primary/10 dark:border-white/10 hover:shadow-xl transition-all group">
                        <div className="size-14 rounded-xl bg-primary text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">{solution.icon}</span>
                        </div>
                        <h2 className="text-2xl font-bold font-display text-primary dark:text-white mb-4">{solution.title}</h2>
                        <p className="text-primary/70 dark:text-white/70 mb-6 leading-relaxed">{solution.description}</p>
                        <ul className="space-y-3">
                            {solution.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm text-primary/80 dark:text-white/80">
                                    <div className="size-5 rounded-full bg-accent-teal/20 text-accent-teal flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-xs">check</span>
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

            <section className="bg-primary text-white p-12 rounded-3xl text-center relative overflow-hidden">
                <div className="absolute right-0 top-0 size-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold font-display mb-4">Ready to Transform Your Fleet Operations?</h2>
                    <p className="text-white/70 max-w-xl mx-auto mb-8">
                        Join leading maritime companies who trust Crewdex for their crew management needs.
                    </p>
                    <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all">
                        Request a Demo
                    </button>
                </div>
            </section>
        </main>
    );
}
