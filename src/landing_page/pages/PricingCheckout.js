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

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

export default function PricingCheckout() {
    const location = useLocation();
    const navigate = useNavigate();
    const { plan, annual } = location.state || {};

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
        if (!plan?.id) {
            navigate("/pricing", { replace: true });
        }
    }, [plan, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handlePayNow = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                setError("Unable to load payment gateway. Please try again.");
                setLoading(false);
                return;
            }

            const billingCycle = annual ? "annual" : "monthly";
            const amount = annual ? plan.annual : plan.monthly;
            if (!amount) {
                setError("Pricing for this plan is not available. Please contact sales.");
                setLoading(false);
                return;
            }

            const orderResponse = await api.post("/payment/order", {
                amount,
                currency: "USD",
                notes: {
                    planId: plan.id,
                    planName: plan.name,
                    billingCycle,
                    setupFee: plan.setup,
                    source: "pricing_checkout",
                },
            });

            const { order } = orderResponse.data || {};
            if (!order || !order.id) {
                setError("Unable to create payment order. Please try again.");
                setLoading(false);
                return;
            }

            const options = {
                key: process.env.REACT_APP_RAZORPAY_KEY_ID || "",
                amount: order.amount,
                currency: order.currency,
                name: "CFM Group",
                description: `${plan.name} plan (${billingCycle})`,
                order_id: order.id,
                notes: order.notes,
                handler: async function (response) {
                    try {
                        const verifyRes = await api.post("/payment/verify", {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        if (verifyRes.data?.isValid) {
                            navigate("/pricing/details", {
                                state: {
                                    planId: plan.id,
                                    planName: plan.name,
                                    billingCycle,
                                    razorpay_order_id: response.razorpay_order_id,
                                    razorpay_payment_id: response.razorpay_payment_id,
                                    setupFee: plan.setup,
                                    fullName: form.fullName,
                                    workEmail: form.workEmail,
                                    phoneCountryCode: form.phoneCountryCode,
                                    phoneNumber: form.phoneNumber,
                                    companyName: form.companyName,
                                    messageNote: form.messageNote,
                                },
                            });
                        } else {
                            setError("Payment could not be verified. Please contact support.");
                        }
                    } catch (err) {
                        console.error("Payment verification error:", err);
                        setError("Something went wrong while verifying payment. Please try again.");
                    } finally {
                        setLoading(false);
                    }
                },
                theme: { color: "#1d4ed8" },
            };

            const rzp = new window.Razorpay(options);
            rzp.on("payment.failed", function () {
                setError("Payment failed or was cancelled. Please try again.");
                setLoading(false);
            });
            rzp.open();
        } catch (err) {
            console.error("Error during payment process:", err);
            setError(err.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (!plan?.id) {
        return null;
    }

    const billingCycle = annual ? "annual" : "monthly";
    const amount = annual ? plan.annual : plan.monthly;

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
                        Back to plans
                    </Link>

                    <div className="mb-8">
                        <span className="inline-block px-4 py-2 mb-3 text-[11px] font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800/80 rounded-full border border-slate-200/60 dark:border-slate-700">
                            {plan.name} · {billingCycle}
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-2">
                            Basic details
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Fill in your details below, then click <strong>Pay Now</strong> to complete payment (${amount}/mo{annual ? ", billed annually" : ""}).
                        </p>
                    </div>

                    <div className="bg-white dark:bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
                        <form onSubmit={handlePayNow} className="space-y-6">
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
                                    {loading ? "Processing..." : "Pay Now"}
                                    {!loading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
                                </button>
                                {error && (
                                    <p className="mt-3 text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
}
