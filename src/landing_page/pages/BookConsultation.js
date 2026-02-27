import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function BookConsultation() {
    const navigate = useNavigate();
    const goToDetailsForm = () => navigate("/schedule-consultation");

    return (
        <main className="bg-white text-slate-900 min-h-screen">
            <section className="pt-6 pb-12 md:pt-8 md:pb-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                            Professional Career Consultation
                        </h1>
                        <p className="text-slate-500 text-lg font-medium">
                            One-on-one private consultation session with Crewdex experts.
                        </p>
                    </div>

                    <div className="bg-white rounded-[3rem] border border-slate-200 shadow-3xl shadow-slate-200/50 overflow-hidden">
                        <div className="p-12 lg:p-16 text-center">
                            <p className="text-blue-600 font-black text-sm uppercase tracking-[0.3em] mb-6">
                                Consultation Fee
                            </p>
                            <h2 className="text-7xl font-black text-slate-900 mb-4">
                                $159 <span className="text-xl text-slate-400 font-bold tracking-normal uppercase">USD</span>
                            </h2>
                            <p className="text-slate-500 font-medium mb-6">
                                Comprehensive advisory for ambitious maritime leaders.
                            </p>

                            <div className="max-w-lg mx-auto text-slate-600 font-medium text-sm mb-8 space-y-2">
                                <p><span className="font-semibold text-slate-700">Session Includes:</span></p>
                                <p>🕐 1 Hour 30 Min — Private Expert Consultation</p>
                                <p>🎁 BONUS: 30-Min Follow-Up Strategy Session — On Us</p>
                            </div>

                            <div className="max-w-md mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-4">
                                {[
                                    "Private 1-on-1 Session",
                                    "Personalized Career Guidance",
                                    "Pathway Strategic Planning",
                                    "Professional Recommendations",
                                    "Complimentary 30-Min Follow-Up Strategy Session"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="size-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-[10px] font-black">done</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-700">{item}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-slate-500 text-xs font-medium italic mb-12 max-w-md mx-auto">
                                Your follow-up session is our commitment to your success — included at no extra cost.
                            </p>

                            <Link
                                to="/schedule-consultation"
                                onClick={(e) => { e.preventDefault(); goToDetailsForm(); }}
                                className="inline-flex items-center gap-3 px-16 py-6 bg-slate-900 text-white rounded-2xl font-black text-xl hover:bg-blue-600 transition-all shadow-2xl hover:shadow-blue-600/30 active:scale-95 group"
                            >
                                Book Your Session
                                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">calendar_month</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
