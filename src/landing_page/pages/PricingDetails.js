import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../utils/api";

const COUNTRY_CODES = [
    { code: "91", label: "India (+91)" },
    { code: "61", label: "Australia (+61)" },
    { code: "1", label: "USA/Canada (+1)" },
    { code: "44", label: "UK (+44)" },
    { code: "971", label: "UAE (+971)" },
    { code: "65", label: "Singapore (+65)" },
    { code: "60", label: "Malaysia (+60)" },
    { code: "63", label: "Philippines (+63)" },
    { code: "62", label: "Indonesia (+62)" },
    { code: "81", label: "Japan (+81)" },
    { code: "82", label: "South Korea (+82)" },
    { code: "86", label: "China (+86)" },
    { code: "33", label: "France (+33)" },
    { code: "49", label: "Germany (+49)" },
    { code: "31", label: "Netherlands (+31)" },
    { code: "39", label: "Italy (+39)" },
    { code: "34", label: "Spain (+34)" },
    { code: "27", label: "South Africa (+27)" },
    { code: "234", label: "Nigeria (+234)" },
    { code: "55", label: "Brazil (+55)" },
    { code: "52", label: "Mexico (+52)" },
    { code: "353", label: "Ireland (+353)" },
    { code: "64", label: "New Zealand (+64)" },
    { code: "48", label: "Poland (+48)" },
    { code: "7", label: "Russia (+7)" },
    { code: "90", label: "Turkey (+90)" },
    { code: "966", label: "Saudi Arabia (+966)" },
    { code: "20", label: "Egypt (+20)" },
    { code: "880", label: "Bangladesh (+880)" },
    { code: "92", label: "Pakistan (+92)" },
    { code: "94", label: "Sri Lanka (+94)" },
    { code: "977", label: "Nepal (+977)" },
    { code: "", label: "Other" },
];

export default function PricingDetails() {
    const location = useLocation();
    const navigate = useNavigate();
    const paymentState = location.state;

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        fullName: "",
        workEmail: "",
        phoneCountryCode: "61",
        phoneNumber: "",
        companyName: "",
        messageNote: "",
    });

    useEffect(() => {
        if (!paymentState?.planId) {
            navigate("/pricing", { replace: true });
        }
    }, [paymentState, navigate]);

    useEffect(() => {
        if (paymentState?.fullName || paymentState?.workEmail) {
            setForm((prev) => ({
                ...prev,
                fullName: paymentState.fullName ?? prev.fullName,
                workEmail: paymentState.workEmail ?? prev.workEmail,
                phoneCountryCode: paymentState.phoneCountryCode ?? prev.phoneCountryCode,
                phoneNumber: paymentState.phoneNumber ?? prev.phoneNumber,
                companyName: paymentState.companyName ?? prev.companyName,
                messageNote: paymentState.messageNote ?? prev.messageNote,
            }));
        }
    }, [paymentState?.fullName, paymentState?.workEmail, paymentState?.phoneCountryCode, paymentState?.phoneNumber, paymentState?.companyName, paymentState?.messageNote]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await api.post("/payment/subscription-details", {
                fullName: form.fullName,
                workEmail: form.workEmail,
                phone: form.phoneCountryCode ? `+${form.phoneCountryCode} ${form.phoneNumber}` : form.phoneNumber,
                companyName: form.companyName,
                messageNote: form.messageNote,
                planId: paymentState?.planId,
                planName: paymentState?.planName,
                billingCycle: paymentState?.billingCycle,
                razorpay_order_id: paymentState?.razorpay_order_id,
                razorpay_payment_id: paymentState?.razorpay_payment_id,
                setupFee: paymentState?.setupFee,
            });
            setSubmitted(true);
        } catch (err) {
            console.error("Submit details error:", err);
            setError(err.response?.data?.message || "Failed to submit details. Please try again or contact support.");
        } finally {
            setLoading(false);
        }
    };

    if (!paymentState?.planId) {
        return null;
    }

    return (
        <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased min-h-screen">
            <section className="pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-8 lg:pb-20 bg-white dark:bg-background-dark">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        to="/pricing"
                        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white font-medium text-sm mb-6 transition-colors"
                        aria-label="Back to pricing"
                    >
                        <span className="material-symbols-outlined text-xl">arrow_back</span>
                        Back
                    </Link>

                    <div className="mb-8">
                        <span className="inline-block px-4 py-2 mb-3 text-[11px] font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800/80 rounded-full border border-slate-200/60 dark:border-slate-700">
                            Payment successful
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-2">
                            Complete your details
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            You&apos;ve selected the <strong>{paymentState.planName}</strong> plan ({paymentState.billingCycle}). Please submit your details below so we can set up your account.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
                        {submitted ? (
                            <div className="py-12 text-center">
                                <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Details submitted</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6">We&apos;ll be in touch shortly to complete your setup.</p>
                                <Link to="/contact" className="text-primary font-semibold hover:underline">Contact us</Link>
                                <span className="text-slate-400 mx-2">|</span>
                                <Link to="/" className="text-primary font-semibold hover:underline">Home</Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Basic Details</h3>
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div className="space-y-1.5">
                                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                                <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John Doe" type="text" required />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Work Email</label>
                                                <input name="workEmail" value={form.workEmail} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="j.doe@company.com" type="email" required />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number (with country code)</label>
                                            <div className="flex flex-wrap gap-2">
                                                <select name="phoneCountryCode" value={form.phoneCountryCode} onChange={handleChange} className="w-32 sm:w-36 px-3 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm font-medium">
                                                    {COUNTRY_CODES.map(({ code, label }) => (
                                                        <option key={code || "other"} value={code}>{label}</option>
                                                    ))}
                                                </select>
                                                <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} className="flex-1 min-w-[8rem] px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="412 345 678" type="tel" required />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Company name (optional)</label>
                                            <input name="companyName" value={form.companyName} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Your company" type="text" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message (optional)</label>
                                            <textarea name="messageNote" value={form.messageNote} onChange={handleChange} rows={2} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="Any message or note for us..." />
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 disabled:bg-primary/60 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                    >
                                        {loading ? "Submitting..." : "Submit"}
                                        {!loading && <span className="material-symbols-outlined text-lg">check_circle</span>}
                                    </button>
                                    {error && (
                                        <p className="mt-3 text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
                                    )}
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
