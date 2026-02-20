import React from "react";
import { Link } from "react-router-dom";
import { Shield, BarChart3, Globe, Users, Zap, Anchor } from 'lucide-react';

export default function Advisory() {
    return (
        <main className="bg-white text-slate-900 overflow-hidden min-h-screen">
            {/* Career Advisory Hero - Cinematic Full-Width Image */}
            <section className="relative w-full overflow-hidden bg-white pt-10 pb-4">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 group">
                        <div className="absolute inset-0 bg-blue-600/5 z-10 pointer-events-none"></div>
                        <img
                            src="/images/Advisory.jpeg"
                            alt="Maritime Career Advisory"
                            className="w-full aspect-[4/3] sm:aspect-[21/9] md:aspect-[18/7] object-cover object-center transform scale-105 animate-slow-zoom transition-transform duration-[3000ms]"
                        />
                        {/* High-end glass overlay for professional touch */}
                        <div className="absolute inset-0 bg-black/10"></div>

                        {/* DESKTOP ONLY: Overlay Content - Bottom Left */}
                        <div className="hidden sm:flex absolute inset-0 items-end justify-start p-10 md:p-14 z-20">
                            <Link
                                to="/contact"
                                className="px-7 py-3.5 bg-slate-950/90 backdrop-blur-md text-white border border-white/10 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-900 transition-all shadow-2xl transform hover:-translate-y-1 active:scale-95 flex items-center gap-2.5 group/btn whitespace-nowrap"
                            >
                                Book a Consultation
                                <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">calendar_month</span>
                            </Link>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                    </div>

                    {/* MOBILE ONLY: Button Below Image */}
                    <div className="mt-8 flex justify-center sm:hidden pb-4">
                        <Link
                            to="/contact"
                            className="px-6 py-4 bg-slate-950 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-3 active:scale-95 transition-all"
                        >
                            Book a Consultation
                            <span className="material-symbols-outlined text-sm">calendar_month</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Problem Recognition Section */}
            <section id="problem" className="py-32 bg-slate-50 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <img
                                src="/images/skynav.jpg"
                                alt="Maritime Professional"
                                className="rounded-[2.5rem] shadow-2xl transition-all duration-1000"
                            />
                            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl max-w-xs border border-slate-100 hidden md:block">
                                <p className="text-blue-600 font-black text-4xl mb-2">72%</p>
                                <p className="text-slate-600 font-bold text-sm leading-tight text-balance">
                                    Of seafarers feel their career has reached a plateau without expert guidance.
                                </p>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight text-balance leading-tight">
                                Feeling Stuck in Your Current <br />
                                <span className="text-blue-600">Rank or Career Path?</span>
                            </h2>
                            <div className="space-y-6 text-lg text-slate-600 font-medium leading-relaxed">
                                <p>
                                    Many maritime professionals remain in the same position for years without clear direction on the next steps. Career progression requires the right certifications, vessel exposure, and strategic planning — but reliable guidance is often unavailable.
                                </p>
                                <p className="p-6 bg-white border-l-4 border-blue-600 rounded-r-2xl shadow-sm italic text-slate-900">
                                    Crewdex bridges this gap by providing professional career advisory tailored specifically to maritime crew across offshore, merchant navy, and superyacht sectors.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What You Will Receive - Visual Gallery */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                            What Our Career <br />
                            <span className="text-blue-600">Consultation Provides</span>
                        </h2>
                        <p className="text-lg text-slate-500 font-medium">
                            Each consultation session is designed to give you clarity, direction, and actionable next steps.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            {
                                title: "Pathway Planning",
                                desc: "Personalized career pathway planning tailored to your specific goals and seatime.",
                                image: "/images/Crew_Swap_management.jpg",
                                icon: Anchor
                            },
                            {
                                title: "Certification Guidance",
                                desc: "Expert advice on required certifications and mandatory STCW/technical upgrades.",
                                image: "/images/Logistics_optimization.jpg",
                                icon: Shield
                            },
                            {
                                title: "Sector Transitions",
                                desc: "Strategic advice on transitioning between vessel types including Offshore and Superyachts.",
                                image: "/images/inventory_management.jpg",
                                icon: Globe
                            },
                            {
                                title: "Market Insights",
                                desc: "Up-to-date salary progression data and opportunities based on global maritime trends.",
                                image: "/images/it solutions.jpg",
                                icon: BarChart3
                            },
                            {
                                title: "Profile Optimization",
                                desc: "Comprehensive review of your professional digital presence and documentation.",
                                image: "/images/skynav.jpg",
                                icon: Users
                            },
                            {
                                title: "Strategic Roadmap",
                                desc: "Actionable recommendations and a clear roadmap toward your next career milestone.",
                                image: "/images/home.png",
                                icon: Zap
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="group bg-slate-50 rounded-[2.5rem] border border-slate-100 overflow-hidden hover:bg-white hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                                <div className="p-3">
                                    <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-white">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                        <div className="absolute bottom-4 left-6 py-1.5 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                            <item.icon className="size-3" />
                                            Professional Review
                                        </div>
                                    </div>
                                </div>
                                <div className="px-8 pb-10 pt-4">
                                    <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-500 font-medium text-sm leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Crewdex - Unified Premium Box Theme */}
            <section className="py-24 relative overflow-hidden bg-white">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/20 blur-[150px] rounded-full opacity-50 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 xl:gap-32 items-center">
                        {/* Image Column - Increased Scale */}
                        <div className="order-2 lg:order-1 relative group/img">
                            <div className="absolute -inset-10 bg-blue-600/5 rounded-full blur-3xl opacity-0 group-hover/img:opacity-100 transition-opacity duration-1000"></div>
                            <div className="relative rounded-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border-[16px] border-slate-50 transition-all duration-700 group-hover/img:border-white">
                                <img
                                    src="/images/it solutions.jpg"
                                    alt="Strategy Partners"
                                    className="w-full object-cover aspect-[4/5] transition-all duration-1000 scale-110 group-hover/img:scale-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent"></div>
                            </div>
                        </div>

                        {/* Content Column - Single Unified Box */}
                        <div className="order-1 lg:order-2">
                            <div className="relative group/box">
                                <div className="bg-white p-10 lg:p-12 rounded-[3.5rem] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.1)] border border-slate-50 group-hover/box:shadow-[0_48px_100px_-20px_rgba(59,130,246,0.15)] transition-all duration-700 transform group-hover/box:-translate-y-3 relative z-10">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100/50 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                                        <Shield className="size-3" />
                                        Built By Professionals
                                    </div>

                                    <h2 className="text-4xl lg:text-6xl font-[1000] text-slate-900 mb-6 leading-[0.95] tracking-[-0.04em]">
                                        Why Maritime <br />
                                        <span className="text-blue-600">Professionals Trust Us</span>
                                    </h2>

                                    <p className="text-lg text-slate-500 font-medium leading-relaxed mb-8 max-w-xl">
                                        Crewdex is built by maritime veterans with direct experience in global deployments, vessel operations, and elite recruitment.
                                    </p>

                                    <div className="grid gap-6">
                                        {[
                                            { title: "Direct Experience", desc: "Expertise in deployments and vessel operations." },
                                            { title: "Industry Aligned", desc: "Guidance aligned with operator hiring standards." },
                                            { title: "Measurable Progress", desc: "Practical advisor focused on achieved career milestones." }
                                        ].map((feat, i) => (
                                            <div key={i} className="flex gap-5 group/item cursor-pointer">
                                                <div className="size-12 rounded-[1rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover/item:bg-[#0d1d31] group-hover/item:border-[#0d1d31] group-hover/item:text-white transition-all duration-300 shadow-sm flex-shrink-0">
                                                    <span className="material-symbols-outlined text-xl font-black">verified</span>
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-slate-900 text-lg mb-0.5 tracking-tight group-hover/item:text-[#0d1d31] transition-colors">{feat.title}</h4>
                                                    <p className="text-slate-500 text-sm font-medium leading-normal">{feat.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                            Professional Career Consultation
                        </h2>
                        <p className="text-slate-500 text-lg font-medium">One-on-one private consultation session with Crewdex experts.</p>
                    </div>

                    <div className="bg-white rounded-[3rem] border border-slate-200 shadow-3xl shadow-slate-200/50 overflow-hidden relative group">
                        <div className="p-12 lg:p-16 text-center">
                            <p className="text-blue-600 font-black text-sm uppercase tracking-[0.3em] mb-6">Consultation Fee</p>
                            <h3 className="text-7xl font-black text-slate-900 mb-4">$89 <span className="text-xl text-slate-400 font-bold tracking-normal uppercase">USD / Hour</span></h3>
                            <p className="text-slate-500 font-medium mb-12">Comprehensive advisory for ambitious maritime leaders.</p>

                            <div className="max-w-md mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-12">
                                {[
                                    "Private 1-on-1 Session",
                                    "Personalized Career Guidance",
                                    "Pathway Strategic Planning",
                                    "Professional Recommendations"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="size-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-[10px] font-black">done</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-700">{item}</p>
                                    </div>
                                ))}
                            </div>

                            <Link to="/contact" className="inline-flex items-center gap-3 px-16 py-6 bg-slate-900 text-white rounded-2xl font-black text-xl hover:bg-blue-600 transition-all shadow-2xl hover:shadow-blue-600/30 active:scale-95 group">
                                Book Your Session
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">calendar_month</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust & Professional Positioning */}
            <section className="py-32 bg-slate-50 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Built for Serious Maritime Professionals</h2>
                    <p className="text-xl text-slate-600 font-medium leading-relaxed mb-10 text-balance">
                        Crewdex supports maritime professionals globally by providing structured career support, professional guidance, and access to international opportunities. Our mission is to help crew not only find jobs, but build long-term, successful maritime careers.
                    </p>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 px-4 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="bg-gradient-to-br from-[#0d1d31] to-[#091623] rounded-[4rem] p-12 lg:p-24 relative overflow-hidden text-center border border-white/5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] transform hover:scale-[1.005] transition-all duration-1000">
                        {/* Dynamic Background Glows */}
                        <div className="absolute top-0 -right-20 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
                        <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>

                        <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
                            <Anchor className="size-96" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-[0.9] text-balance">
                                Take the Next Step in Your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">
                                    Maritime Career
                                </span>
                            </h2>
                            <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">
                                Your career progression deserves the right strategy and guidance. Book a consultation today and gain the clarity needed to move forward with confidence.
                            </p>
                            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-500 transition-all shadow-[0_20px_50px_-10px_rgba(37,99,235,0.4)] hover:shadow-[0_25px_60px_-5px_rgba(37,99,235,0.6)] transform hover:-translate-y-1 active:scale-95 group">
                                Schedule Your Consultation
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Disclaimer Footer Note */}
            <section className="py-12 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] leading-relaxed">
                        Consultations are conducted by experienced maritime professionals. <br />
                        Crewdex provides career advisory services and does not guarantee employment outcomes.
                    </p>
                </div>
            </section>

            <div className="h-20 bg-white"></div>
        </main>
    );
}
