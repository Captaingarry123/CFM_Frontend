import FeaturesSection from "../components/FeaturesSection";
import HeroCarousel from "../components/VideoHero";
import { useRef, useState, useEffect } from "react";

export default function Home() {
    const videoRef = useRef(null);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(error => {
                console.log("Autoplay with audio was blocked by browser:", error);
                // If blocked, we stay muted to at least allow autoplay
                setIsMuted(true);
            });
        }
    }, []);

    return (
        <main className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
            <HeroCarousel />

            {/* About Section */}
            <section className="py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="order-2 lg:order-1 relative flex items-center justify-center">
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-slate-900 group">
                                <video
                                    ref={videoRef}
                                    className="w-full h-auto aspect-video block"
                                    autoPlay
                                    muted={isMuted}
                                    loop
                                    playsInline
                                    src="/images/home_videoo.mp4"
                                />
                                <button
                                    onClick={() => {
                                        if (videoRef.current) {
                                            videoRef.current.muted = !videoRef.current.muted;
                                            setIsMuted(videoRef.current.muted);
                                        }
                                    }}
                                    className="absolute bottom-4 right-4 size-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <span className="material-symbols-outlined text-sm">
                                        {isMuted ? "volume_off" : "volume_up"}
                                    </span>
                                </button>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <h2 className="text-primary/40 dark:text-white/40 text-sm font-black uppercase tracking-[0.3em] mb-3">
                                The Digital Standard
                            </h2>
                            <h3 className="text-4xl lg:text-5xl font-black text-primary dark:text-white mb-6 leading-tight font-display">
                                Comprehensive Digital Crew Management Ecosystem
                            </h3>
                            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                Our platform provides a structured, informative flow using a modern grid system and sophisticated tools. We bridge the gap between shore operations and vessel personnel with real-time data synchronization.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary dark:text-white p-1 bg-primary/5 rounded">check_circle</span>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">Full IMO &amp; MLC compliance tracking automatically.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary dark:text-white p-1 bg-primary/5 rounded">check_circle</span>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">Real-time fatigue management and rest hour monitoring.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary dark:text-white p-1 bg-primary/5 rounded">check_circle</span>
                                    <span className="text-slate-700 dark:text-slate-300 font-medium">Seamless integration with existing ERP and Payroll systems.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 dark:bg-white/5 dark:text-white dark:border-white/10">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Next-Gen Maritime Operations
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-black text-primary leading-[1.1] mb-6 dark:text-white font-display">
                                Streamline Your Maritime Crew Operations
                            </h1>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6 max-w-lg">
                                Optimize your fleet with our high-end, professional management system designed specifically for the rigorous demands of the modern maritime industry.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                                    Get Started Free <span className="material-symbols-outlined">arrow_forward</span>
                                </button>
                                <button className="bg-white border-2 border-primary/10 text-primary px-8 py-4 rounded-xl text-lg font-bold hover:bg-primary/5 transition-all dark:bg-transparent dark:text-white dark:border-white/20">
                                    Watch Product Tour
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl dark:bg-primary/20"></div>
                            <div className="relative bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-2xl border border-primary/5 dark:border-white/5">
                                <img
                                    alt="System Dashboard"
                                    className="rounded-xl w-full h-auto object-cover aspect-video"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuWUTuJK2t02Ab4C4BfTuzt6F3JSm5gSns0vZJwHEUWSTa3s6oiLSjnZpe9Ue6gz7nTolPSmqCfxIbd3in39WcXNI5vsxxgYb_N3wX_LYRT4hxYaCyvNtNkHb6oVtWWpDZeGBBmd4KNX2AYmIQoMqoYB4a9kAl4d2vD8VHvnv45g2utZ9j1ZagwEyPqGi9YKHVEzCchW2BMa83DxviXzcyol-RyKC7YnCujgUcvz5Oa--pnoGsD4D80kQz_YQlcAHOYqbu77fm0dSh"
                                />
                                <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-2xl shadow-xl hidden md:block">
                                    <div className="flex items-center gap-4">
                                        <div className="size-12 rounded-full bg-white/20 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-3xl">insights</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium opacity-80">Efficiency Gain</p>
                                            <p className="text-2xl font-bold">+42% Yearly</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section removed and moved to Crew Management page */}

            {/* Compliance Section */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="lg:w-1/3 sticky top-32">
                            <h2 className="text-4xl font-bold font-display mb-6 text-primary dark:text-white">
                                Compliance &amp; Risk Control Excellence
                            </h2>
                            <p className="text-primary/70 dark:text-white/70 mb-8">
                                Maintain total maritime readiness. Our compliance engine monitors regulatory standards in real-time to prevent costly vessel detentions.
                            </p>
                            <ul className="space-y-4">
                                {['MLC/STCW Regulatory Guardrails', 'Automated Expiration Alerts', 'Verified Medical Fitness Tracking'].map(item => (
                                    <li key={item} className="flex gap-4 items-center">
                                        <div className="size-6 rounded-full bg-accent-teal/20 text-accent-teal flex items-center justify-center">
                                            <span className="material-symbols-outlined text-sm">check</span>
                                        </div>
                                        <span className="text-sm font-medium text-primary dark:text-white">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <button className="mt-10 w-full bg-primary/5 border border-primary/20 text-primary dark:text-white py-4 rounded-lg font-bold hover:bg-primary/10 transition-all flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined">security</span>
                                Open Compliance Audit
                            </button>
                        </div>
                        <div className="lg:w-2/3 w-full space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white dark:bg-primary/30 p-8 rounded-2xl border border-primary/10 dark:border-white/10 shadow-sm">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h4 className="font-bold text-lg text-primary dark:text-white">STCW Certification</h4>
                                            <p className="text-xs text-primary/50 dark:text-white/50 uppercase tracking-widest">Fleet-wide status</p>
                                        </div>
                                        <div className="size-12 rounded-full border-4 border-accent-teal border-r-transparent flex items-center justify-center text-[10px] font-black text-primary dark:text-white">94%</div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-2 w-full bg-primary/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-accent-teal w-[94%]"></div>
                                        </div>
                                        <div className="flex justify-between text-[10px] font-bold">
                                            <span className="text-primary/60 dark:text-white/60">ACTIVE: 1,240</span>
                                            <span className="text-red-500">EXPIRING: 12</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-primary/30 p-8 rounded-2xl border border-primary/10 dark:border-white/10 shadow-sm">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h4 className="font-bold text-lg text-primary dark:text-white">MLC Rest Hours</h4>
                                            <p className="text-xs text-primary/50 dark:text-white/50 uppercase tracking-widest">Vessel Real-time</p>
                                        </div>
                                        <span className="material-symbols-outlined text-accent-teal">verified_user</span>
                                    </div>
                                    <div className="flex items-end gap-2">
                                        {['h-10', 'h-14', 'h-8', 'h-12', 'h-16', 'h-11'].map((h, i) => (
                                            <div key={i} className={`${h} w-3 ${i === 5 ? 'bg-accent-teal/30' : 'bg-accent-teal'} rounded-sm`}></div>
                                        ))}
                                        <div className="grow pl-4">
                                            <p className="text-2xl font-black text-primary dark:text-white">Compliant</p>
                                            <p className="text-[10px] text-primary/40 dark:text-white/40">NO VIOLATIONS IN 48H</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-primary text-white p-8 rounded-2xl relative overflow-hidden">
                                <div className="absolute right-0 top-0 size-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="size-12 rounded-lg bg-white/10 flex items-center justify-center">
                                            <span className="material-symbols-outlined">inventory_2</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold font-display">Audit-Ready Vault</h3>
                                            <p className="text-sm text-white/60">Encrypted repository for flag state &amp; port control inspections.</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {[
                                            { icon: 'description', label: 'Crew List', sub: 'Last Sync: 2m ago' },
                                            { icon: 'medical_services', label: 'Medical Certs', sub: 'ENG1 Verified' },
                                            { icon: 'shield', label: 'Insurance', sub: 'P&I Coverage' },
                                            { icon: 'workspace_premium', label: 'STCW Endorse', sub: 'Flag Approved' },
                                        ].map((doc) => (
                                            <div key={doc.label} className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
                                                <span className="material-symbols-outlined text-white/40 mb-2 group-hover:text-white transition-colors">{doc.icon}</span>
                                                <p className="text-xs font-bold">{doc.label}</p>
                                                <p className="text-[10px] text-white/40 italic">{doc.sub}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advanced ATS */}
            <section className="pt-4 pb-16 lg:pt-8 lg:pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5 space-y-6">
                            <h3 className="text-3xl font-display font-medium text-primary dark:text-white">Advanced Applicant Tracking System</h3>
                            <p className="text-primary/70 dark:text-white/70 leading-relaxed">
                                Revolutionize your recruitment pipeline with specialized maritime ATS. Automate background checks, document verification, and interview scheduling in one unified interface.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    { icon: 'filter_list', text: 'Smart AI Screening for Rank Requirements' },
                                    { icon: 'description', text: 'Automatic Sea-Service Verification' },
                                    { icon: 'handshake', text: 'Integrated Digital Contracts & Sign-on' },
                                ].map(item => (
                                    <li key={item.text} className="flex items-center gap-3">
                                        <div className="size-8 rounded bg-primary/5 dark:bg-white/5 flex items-center justify-center text-primary dark:text-white">
                                            <span className="material-symbols-outlined text-lg">{item.icon}</span>
                                        </div>
                                        <span className="text-sm font-medium text-primary dark:text-white">{item.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-8 rounded-2xl border border-primary/10 dark:border-white/10 shadow-sm overflow-hidden">
                            <div className="flex items-center justify-between mb-8">
                                <h5 className="font-bold text-primary/40 dark:text-white/40 uppercase tracking-widest text-xs">Recruitment Funnel Overview</h5>
                                <span className="text-[10px] font-bold bg-accent-success/10 text-accent-success px-2 py-1 rounded">Live Data</span>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { label: 'Application Stage', count: '450 Candidates', width: '100%', opacity: 'bg-primary' },
                                    { label: 'Technical Interview', count: '125 Candidates', width: '65%', opacity: 'bg-primary/70' },
                                    { label: 'Contract Negotiation', count: '42 Candidates', width: '25%', opacity: 'bg-primary/40' },
                                ].map(stage => (
                                    <div key={stage.label} className="relative pt-1">
                                        <div className="flex mb-2 items-center justify-between">
                                            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary dark:text-white bg-primary/5 dark:bg-white/5">{stage.label}</span>
                                            <span className="text-xs font-semibold inline-block text-primary dark:text-white">{stage.count}</span>
                                        </div>
                                        <div className="overflow-hidden h-3 mb-4 text-xs flex rounded bg-primary/5 dark:bg-white/5">
                                            <div className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${stage.opacity}`} style={{ width: stage.width }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-primary/5 dark:border-white/10 grid grid-cols-2 gap-4">
                                <div className="p-4 bg-background-light dark:bg-slate-900/50 rounded-lg">
                                    <p className="text-[10px] text-primary/50 dark:text-white/50 font-bold uppercase">Time to Hire</p>
                                    <p className="text-xl font-bold text-primary dark:text-white">14.2 Days</p>
                                </div>
                                <div className="p-4 bg-background-light dark:bg-slate-900/50 rounded-lg">
                                    <p className="text-[10px] text-primary/50 dark:text-white/50 font-bold uppercase">Acceptance Rate</p>
                                    <p className="text-xl font-bold text-primary dark:text-white">88.5%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-10 lg:p-16 relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <span className="material-symbols-outlined text-[200px]">hub</span>
                        </div>
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 font-display">
                                Ready to revolutionize your crew management?
                            </h2>
                            <p className="text-white/70 text-lg mb-8">
                                Join hundreds of maritime companies that trust Crewdex for their daily operations.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <button className="bg-white text-primary px-10 py-4 rounded-xl text-lg font-bold hover:shadow-xl transition-all">Get Started Now</button>
                                <button className="bg-primary/20 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-primary/40 transition-all">Contact Sales</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
