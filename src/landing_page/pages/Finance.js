import { useState } from 'react';

export default function Finance() {
    const [demoAmount, setDemoAmount] = useState('1000');
    const [demoCurrency, setDemoCurrency] = useState('USD');
    const [demoStatus, setDemoStatus] = useState(null); // 'processing' | 'success' | null

    const handleDemoPayment = () => {
        setDemoStatus('processing');
        setTimeout(() => setDemoStatus('success'), 1500);
    };

    const resetDemo = () => {
        setDemoStatus(null);
        setDemoAmount('1000');
        setDemoCurrency('USD');
    };

    return (
        <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8 bg-background-light dark:bg-background-dark">
            {/* Demo Payment Section - Top */}
            <section className="mb-12 rounded-2xl border-2 border-dashed border-accent-teal/40 bg-accent-teal/5 dark:bg-accent-teal/10 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-accent-teal text-2xl">credit_card</span>
                        <h2 className="text-xl font-bold font-display text-primary dark:text-white">Demo Payment</h2>
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold">DEMO</span>
                    </div>
                </div>
                <p className="text-sm text-primary/60 dark:text-white/60 mb-6">Try a simulated payment — no real charges. For testing only.</p>
                {demoStatus === 'success' ? (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-emerald-500 text-3xl">check_circle</span>
                            <div>
                                <p className="font-bold text-primary dark:text-white">Payment successful (Demo)</p>
                                <p className="text-sm text-primary/60 dark:text-white/60">{demoCurrency} {demoAmount} — Simulated transaction completed.</p>
                            </div>
                        </div>
                        <button onClick={resetDemo} className="border border-primary/20 dark:border-white/20 text-primary dark:text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/5 transition-all">
                            Try again
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-wrap items-end gap-4">
                        <div>
                            <label className="block text-xs font-bold text-primary/60 dark:text-white/60 mb-1">Amount</label>
                            <input
                                type="text"
                                value={demoAmount}
                                onChange={(e) => setDemoAmount(e.target.value)}
                                className="w-full sm:w-32 px-4 py-3 rounded-lg border border-primary/20 dark:border-white/20 bg-white dark:bg-primary/20 text-primary dark:text-white font-medium focus:ring-2 focus:ring-accent-teal focus:border-accent-teal"
                                placeholder="1000"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-primary/60 dark:text-white/60 mb-1">Currency</label>
                            <select
                                value={demoCurrency}
                                onChange={(e) => setDemoCurrency(e.target.value)}
                                className="w-full sm:w-28 px-4 py-3 rounded-lg border border-primary/20 dark:border-white/20 bg-white dark:bg-primary/20 text-primary dark:text-white font-medium focus:ring-2 focus:ring-accent-teal focus:border-accent-teal"
                            >
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                                <option value="PHP">PHP</option>
                                <option value="INR">INR</option>
                            </select>
                        </div>
                        <button
                            onClick={handleDemoPayment}
                            disabled={demoStatus === 'processing'}
                            className="bg-accent-teal text-white px-6 py-3 rounded-lg font-bold hover:bg-accent-teal/90 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {demoStatus === 'processing' ? (
                                <>
                                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                    Processing…
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">payments</span>
                                    Try Demo Payment
                                </>
                            )}
                        </button>
                    </div>
                )}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary dark:bg-white/10 dark:text-white text-xs font-bold uppercase tracking-wider">
                        <span className="material-symbols-outlined text-sm">payments</span>
                        Maritime Global Engine
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold font-display text-primary dark:text-white leading-[1.1]">
                        Payroll &amp; <span className="text-primary/50 dark:text-white/40 italic font-medium">Allotments</span>
                    </h1>
                    <p className="text-lg text-primary/70 dark:text-white/70 max-w-xl leading-relaxed">
                        Execute global payouts with our sophisticated multi-currency engine.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <button className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all flex items-center gap-2 group">
                            Launch Payroll Engine
                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                        </button>
                        <button className="border-2 border-primary/20 text-primary dark:text-white px-8 py-4 rounded-lg font-bold hover:bg-primary/5 transition-all">
                            View Rates
                        </button>
                    </div>
                </div>
                <div className="relative bg-white dark:bg-primary/20 rounded-2xl border border-primary/10 dark:border-white/10 p-8 shadow-2xl overflow-hidden min-h-[400px]">
                    <div className="relative z-10 flex flex-col h-full">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-xl font-display text-primary dark:text-white">Currency Visualizer</h3>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 rounded bg-accent-teal/10 text-accent-teal text-[10px] font-bold">LIVE SYNC</span>
                                <span className="px-2 py-1 rounded bg-primary/5 text-primary dark:text-white text-[10px] font-bold">UTC +0</span>
                            </div>
                        </div>
                        <div className="space-y-6 grow">
                            {[
                                { currency: 'USD', label: 'Allotment Payout', sub: 'Domestic Account', amount: '$12,450.00', bg: 'bg-blue-100', text: 'text-blue-600' },
                                { currency: 'EUR', label: 'Portage Bill', sub: 'IBAN Transfer', amount: '€11,290.45', bg: 'bg-indigo-100', text: 'text-indigo-600' },
                                { currency: 'PHP', label: 'Home Remittance', sub: 'Direct Deposit', amount: '₱695,400.00', bg: 'bg-emerald-100', text: 'text-emerald-600' },
                            ].map((row) => (
                                <div key={row.currency} className="flex items-center justify-between p-4 rounded-xl bg-background-light dark:bg-white/5 border border-primary/5 dark:border-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className={`size-10 rounded-full ${row.bg} flex items-center justify-center ${row.text} font-bold`}>{row.currency}</div>
                                        <div>
                                            <p className="text-sm font-bold text-primary dark:text-white">{row.label}</p>
                                            <p className="text-xs text-primary/40 dark:text-white/40">{row.sub}</p>
                                        </div>
                                    </div>
                                    <p className="text-lg font-bold text-primary dark:text-white">{row.amount}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-16 pt-2">
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold font-display mb-4 text-primary dark:text-white">Financial Management Ecosystem</h2>
                    <p className="text-primary/60 dark:text-white/60 max-w-2xl mx-auto">
                        Our four-stage digital pipeline automates the complex journey from raw sea-time data to final enterprise reconciliation.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-primary/10 -z-10"></div>
                    {[
                        { phase: '01', icon: 'calculate', title: 'Automated Calculations', desc: 'Proprietary gross-to-net processing engine with automated tax jurisdiction handling.' },
                        { phase: '02', icon: 'timer', title: 'Overtime & Leave', desc: 'Dynamic tracking of sea-time benefits and maritime-specific leave entitlement scaling.' },
                        { phase: '03', icon: 'receipt_long', title: 'Expense Claims', desc: 'Digital receipt management with OCR-enabled verification for fleet-wide expenses.' },
                        { phase: '04', icon: 'sync_alt', title: 'ERP Sync', desc: 'Seamless bi-directional integration with SAP, Oracle, and Microsoft Dynamics.' },
                    ].map((step) => (
                        <div key={step.phase} className="bg-white dark:bg-primary/40 p-6 rounded-xl border border-primary/10 dark:border-white/10 hover:shadow-xl transition-all group cursor-default">
                            <div className="size-12 rounded-lg bg-primary text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">{step.icon}</span>
                            </div>
                            <p className="text-xs font-bold text-accent-teal mb-1 uppercase tracking-tighter">Phase {step.phase}</p>
                            <h3 className="font-bold text-lg mb-2 text-primary dark:text-white">{step.title}</h3>
                            <p className="text-sm text-primary/70 dark:text-white/70">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-accent-gold/5 border border-accent-gold/20 p-10 rounded-3xl text-center">
                <h2 className="text-3xl font-bold font-display mb-4 text-primary dark:text-white">Need specialized compliance advice?</h2>
                <p className="text-primary/70 dark:text-white/70 max-w-xl mx-auto mb-8">
                    Our maritime legal experts are available to review your fleet&apos;s payroll compliance and flag state requirements.
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all">Speak to a Consultant</button>
                    <button className="bg-white dark:bg-slate-800 text-primary dark:text-white border border-primary/10 dark:border-white/10 px-8 py-3 rounded-lg font-bold hover:bg-primary/5 transition-all">Download Compliance Guide</button>
                </div>
            </section>
        </main>
    );
}
