import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ScheduleConsultation() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        fullName: "",
        workEmail: "",
        phoneCountryCode: "61",
        phoneNumber: "",
        preferredDate: "",
        preferredTime: "",
        timezone: "",
        messageNote: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleCountryCodeInput = (e) => {
        const digits = e.target.value.replace(/\D/g, "");
        setForm((prev) => ({ ...prev, phoneCountryCode: digits }));
    };

    const handleProceedToPayment = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased min-h-screen">
            <section className="py-16 md:py-24 bg-white dark:bg-background-dark">
                <div className="max-w-2xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 rounded-full">Career Advisory</span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Schedule Your Consultation</h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400">One-on-one career advisory with our maritime experts.</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900/50 p-8 md:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
                        {submitted ? (
                            <div className="py-12 text-center">
                                <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Request Received</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6">We&apos;ll confirm your consultation slot and payment details shortly.</p>
                                <Link to="/contact" className="text-primary font-semibold hover:underline">Back to Contact</Link>
                            </div>
                        ) : (
                            <form onSubmit={handleProceedToPayment} className="space-y-8">
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Basic Details</h3>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                            <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John Doe" type="text" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Work Email</label>
                                            <input name="workEmail" value={form.workEmail} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="j.doe@company.com" type="email" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number (with country code)</label>
                                            <div className="flex flex-wrap gap-2">
                                                <input name="phoneCountryCode" value={form.phoneCountryCode} onChange={handleCountryCodeInput} className="w-20 sm:w-24 px-3 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm font-medium" placeholder="91" type="tel" inputMode="numeric" title="Country code (digits only)" />
                                                <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.form?.requestSubmit(); }} className="flex-1 min-w-[8rem] px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="412 345 678" type="tel" required />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Scheduling</h3>
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Date</label>
                                            <input name="preferredDate" value={form.preferredDate} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" type="date" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Time</label>
                                            <input name="preferredTime" value={form.preferredTime} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" type="time" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Timezone</label>
                                            <input name="timezone" value={form.timezone} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="e.g. Australia/Sydney, Asia/Kolkata" type="text" />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Message</h3>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message note</label>
                                        <textarea name="messageNote" value={form.messageNote} onChange={handleChange} rows={4} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y" placeholder="Any message or note for us..." />
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                                        Proceed to Payment
                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                    <p className="mt-6 text-center">
                        <Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium">← Contact Us</Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
