import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, BarChart3, Globe, Users, Zap, Anchor, Search, FileText, ExternalLink } from 'lucide-react';
import api from "../../utils/api";

export default function Advisory() {
    const navigate = useNavigate();
    const goToBookConsultationPage = () => navigate("/schedule-consultation");
    const goToScheduleConsultation = () => navigate("/schedule-consultation");

    const [consultationIdInput, setConsultationIdInput] = useState("");
    const [documentsResult, setDocumentsResult] = useState(null);
    const [documentsError, setDocumentsError] = useState("");
    const [documentsLoading, setDocumentsLoading] = useState(false);
    const lastFetchedId = useRef("");

    const fetchDocumentsById = async (id) => {
        const normalized = id.toUpperCase();
        if (id.length !== 8 || normalized === lastFetchedId.current) return;
        lastFetchedId.current = normalized;
        setDocumentsError("");
        setDocumentsResult(null);
        setDocumentsLoading(true);
        try {
            const res = await api.get(`/consultations/documents/${encodeURIComponent(id)}`);
            setDocumentsResult(res.data);
            setDocumentsError("");
        } catch (err) {
            setDocumentsResult(null);
            setDocumentsError(err.response?.data?.message || "Consultation not found. Please check your ID.");
        } finally {
            setDocumentsLoading(false);
        }
    };

    const handleTrackDocuments = async (e) => {
        e?.preventDefault();
        const id = consultationIdInput.replace(/[^A-Za-z0-9]/g, "").slice(0, 8);
        setConsultationIdInput(id);
        if (id.length !== 8) {
            setDocumentsError("Please enter a valid 8-character Consultation ID (letters and numbers).");
            setDocumentsResult(null);
            return;
        }
        await fetchDocumentsById(id);
    };

    const handleIdChange = (value) => {
        const id = value.replace(/[^A-Za-z0-9]/g, "").slice(0, 8);
        setConsultationIdInput(id);
        if (id.length < 8) {
            lastFetchedId.current = "";
            setDocumentsResult(null);
            setDocumentsError("");
        } else if (id.length === 8) {
            fetchDocumentsById(id);
        }
    };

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
                        {/* High-end glass overlay for professional touch - pointer-events-none so buttons stay clickable */}
                        <div className="absolute inset-0 bg-black/10 pointer-events-none" aria-hidden="true"></div>

                        {/* DESKTOP ONLY: Overlay Content - Bottom Left */}
                        <div className="hidden sm:flex absolute inset-0 items-end justify-start p-10 md:p-14 z-20 pointer-events-none">
                            <Link
                                to="/schedule-consultation"
                                onClick={goToBookConsultationPage}
                                className="px-7 py-3.5 bg-slate-950/90 backdrop-blur-md text-white border border-white/10 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-900 transition-all shadow-2xl transform hover:-translate-y-1 active:scale-95 flex items-center gap-2.5 group/btn whitespace-nowrap pointer-events-auto"
                            >
                                Book your Session
                                <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">calendar_month</span>
                            </Link>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
                    </div>

                    {/* MOBILE ONLY: Button Below Image */}
                    <div className="mt-8 flex justify-center sm:hidden pb-4">
                        <Link
                            to="/schedule-consultation"
                            onClick={goToBookConsultationPage}
                            className="px-6 py-4 bg-slate-950 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-3 active:scale-95 transition-all"
                        >
                            Book a Consultation
                            <span className="material-symbols-outlined text-sm">calendar_month</span>
                        </Link>
                    </div>

                    {/* Track consultation documents by ID */}
                    <div className="mt-10 mb-6 max-w-2xl mx-auto">
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                                <Search className="h-5 w-5 text-blue-600" />
                                Track your consultation documents
                            </h3>
                            <p className="text-sm text-slate-500 mb-4">
                                Enter your 8-character Consultation ID (letters and numbers, small or capital) to view documents shared for your session.
                            </p>
                            <form onSubmit={handleTrackDocuments} className="flex flex-col sm:flex-row gap-3">
                                <input
                                    type="text"
                                    maxLength={8}
                                    placeholder="e.g. A1B2C3D4 or a1b2c3d4"
                                    value={consultationIdInput}
                                    onChange={(e) => handleIdChange(e.target.value)}
                                    className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-mono text-slate-900 placeholder:text-slate-400"
                                />
                                <button
                                    type="submit"
                                    disabled={documentsLoading}
                                    className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 disabled:opacity-60 flex items-center justify-center gap-2"
                                >
                                    {documentsLoading ? (
                                        <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                                    ) : (
                                        <Search className="h-5 w-5" />
                                    )}
                                    Search
                                </button>
                            </form>
                            {documentsLoading && (
                                <p className="mt-3 text-sm text-slate-600 font-medium flex items-center gap-2">
                                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-slate-400 border-t-transparent" />
                                    Fetching...
                                </p>
                            )}
                            {documentsError && !documentsLoading && (
                                <p className="mt-3 text-sm text-red-600 font-medium">{documentsError}</p>
                            )}
                            {documentsResult && !documentsLoading && (
                                <div className="mt-4 pt-4 border-t border-slate-200">
                                    <p className="text-sm font-semibold text-slate-700 mb-2">
                                        Consultation ID: <span className="font-mono text-blue-600">{documentsResult.consultationId}</span>
                                        {documentsResult.fullName && (
                                            <span className="text-slate-500 font-normal ml-2">({documentsResult.fullName})</span>
                                        )}
                                    </p>
                                    {documentsResult.attachments && documentsResult.attachments.length > 0 ? (
                                        <>
                                            <p className="text-sm font-bold text-green-700 mb-2">
                                                Documents uploaded ({documentsResult.attachments.length})
                                            </p>
                                            <ul className="space-y-2">
                                                {documentsResult.attachments.map((att, i) => (
                                                    <li key={i}>
                                                        <a
                                                            href={att.fileUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                                                        >
                                                            <FileText className="h-4 w-4 flex-shrink-0" />
                                                            {att.fileName}
                                                            <ExternalLink className="h-3.5 w-3.5" />
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    ) : (
                                        <p className="text-sm text-amber-700 font-medium bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                                            No documents have been uploaded for this consultation yet. Documents shared by our team will appear here.
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Problem Recognition Section */}
            <section id="problem" className="py-20 lg:py-24 bg-slate-50 relative overflow-hidden">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <img
                                src="/images/path.jpeg"
                                alt="Career path - maritime professionals"
                                className="rounded-[2.5rem] shadow-2xl transition-all duration-1000 w-full object-cover"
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
            <section className="pt-16 pb-10 bg-white">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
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
                                image: "/images/PathwayPlanning.jpeg",
                                icon: Anchor
                            },
                            {
                                title: "Certification Guidance",
                                desc: "Expert advice on required certifications and mandatory STCW/technical upgrades.",
                                image: "/images/CertificationGuidance.jpeg",
                                icon: Shield
                            },
                            {
                                title: "Sector Transitions",
                                desc: "Strategic advice on transitioning between vessel types including Offshore and Superyachts.",
                                image: "/images/SectorTransitions.jpeg",
                                icon: Globe
                            },
                            {
                                title: "Market Insights",
                                desc: "Up-to-date salary progression data and opportunities based on global maritime trends.",
                                image: "/images/MarketInsights.jpeg",
                                icon: BarChart3
                            },
                            {
                                title: "Profile Optimization",
                                desc: "Comprehensive review of your professional digital presence and documentation.",
                                image: "/images/ProfileOptimization.jpeg",
                                icon: Users
                            },
                            {
                                title: "Strategic Roadmap",
                                desc: "Actionable recommendations and a clear roadmap toward your next career milestone.",
                                image: "/images/StrategicRoadmap.jpeg",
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

            {/* Why Trust Crewdex + Consultation Pricing - Two Column */}
            <section className="pt-10 pb-16 bg-white">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-10 items-start">
                        {/* Left: Image + Why Maritime Professionals Trust Crewdex */}
                        <div className="space-y-8">
                            <div className="relative rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 aspect-[16/10] max-h-[280px] lg:max-h-[320px] bg-slate-100">
                                <img
                                    src="/images/marine.jpeg"
                                    alt="Why Maritime Professionals Trust Crewdex"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight">
                                    Why Maritime Professionals Trust Crewdex
                                </h2>
                                <ul className="space-y-5">
                                    <li className="flex gap-4 items-start">
                                        <span className="mt-1.5 size-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                                        </span>
                                        <span className="text-slate-600 font-medium leading-relaxed">
                                            Crewdex is built by maritime professionals with direct experience in crew deployment, vessel operations, and global maritime recruitment.
                                        </span>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <span className="mt-1.5 size-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                                        </span>
                                        <span className="text-slate-600 font-medium leading-relaxed">
                                            We understand the real requirements of vessel operators and provide guidance aligned with industry standards and hiring expectations.
                                        </span>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <span className="mt-1.5 size-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                                        </span>
                                        <span className="text-slate-600 font-medium leading-relaxed">
                                            Our advisory is practical, realistic, and focused on helping you achieve measurable career progress.
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right: Professional Career Consultation + Pricing Card */}
                        <div className="lg:sticky lg:top-24 space-y-6">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight">
                                    Professional Career Consultation
                                </h2>
                                <p className="text-slate-500 text-lg font-medium">
                                    One-on-one private consultation session with Crewdex experts.
                                </p>
                            </div>
                            <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden border-slate-200">
                                <div className="p-8 lg:p-12 text-center">
                                    <p className="text-blue-600 font-black text-sm uppercase tracking-[0.3em] mb-4">Consultation Fee</p>
                                    <h3 className="text-5xl lg:text-6xl font-black text-slate-900 mb-3">$159 <span className="text-lg text-slate-400 font-bold uppercase">USD</span></h3>
                                    <p className="text-slate-500 font-medium mb-6 text-sm">Comprehensive advisory for ambitious maritime leaders.</p>

                                    <div className="max-w-lg mx-auto text-slate-600 font-medium text-sm mb-6 space-y-2">
                                        <p><span className="font-semibold text-slate-700">Session Includes:</span></p>
                                        <p>🕐 1 Hour 30 Min — Private Expert Consultation</p>
                                        <p>🎁 BONUS: 30-Min Follow-Up Strategy Session — On Us</p>
                                    </div>

                                    <div className="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-4">
                                        {[
                                            "Private 1-on-1 Session",
                                            "Personalized Career Guidance",
                                            "Pathway Strategic Planning",
                                            "Professional Recommendations",
                                            "Complimentary 30-Min Follow-Up Strategy Session"
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <div className="size-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                                    <span className="material-symbols-outlined text-[8px] font-black">done</span>
                                                </div>
                                                <p className="text-xs font-bold text-slate-700">{item}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-slate-500 text-xs font-medium italic mb-8 max-w-md mx-auto">
                                        Your follow-up session is our commitment to your success — included at no extra cost.
                                    </p>

                                    <Link to="/schedule-consultation" onClick={goToScheduleConsultation} className="inline-flex items-center gap-3 px-12 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-blue-600 transition-all shadow-2xl hover:shadow-blue-600/30 active:scale-95 group">
                                        Book Your Session
                                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">calendar_month</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust & Professional Positioning */}
            <section className="py-20 lg:py-24 bg-slate-50 text-center">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">Built for Serious Maritime Professionals</h2>
                        <p className="text-xl text-slate-600 font-medium leading-relaxed mb-10 text-balance">
                            Crewdex supports maritime professionals globally by providing structured career support, professional guidance, and access to international opportunities. Our mission is to help crew not only find jobs, but build long-term, successful maritime careers.
                        </p>
                        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 lg:py-24 bg-white">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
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
                                <Link to="/schedule-consultation" onClick={goToBookConsultationPage} className="inline-flex items-center gap-3 px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-500 transition-all shadow-[0_20px_50px_-10px_rgba(37,99,235,0.4)] hover:shadow-[0_25px_60px_-5px_rgba(37,99,235,0.6)] transform hover:-translate-y-1 active:scale-95 group">
                                    Book Your session
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Disclaimer Footer Note */}
            <section className="py-8 bg-white border-t border-slate-100">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
