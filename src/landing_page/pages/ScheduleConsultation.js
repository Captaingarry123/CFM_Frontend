import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReactDatepicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import api from "../../utils/api";

const DatePicker = (typeof (ReactDatepicker?.default) === "function" ? ReactDatepicker.default : ReactDatepicker) || ReactDatepicker;

// Min date = 19 days from today; dates before that show as "booked"
function getMinConsultationDate() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const min = new Date(today);
<<<<<<< Updated upstream
    min.setDate(min.getDate() + 28);
=======
    min.setDate(min.getDate() + 19);
>>>>>>> Stashed changes
    return min;
}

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

function isBookedDate(date, minDate) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d >= today && d < minDate;
}

export default function ScheduleConsultation() {
    const navigate = useNavigate();
    const minConsultationDate = useMemo(getMinConsultationDate, []);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [demoPaymentStatus, setDemoPaymentStatus] = useState(null); // null | 'processing' | 'success'
    const [form, setForm] = useState({
        fullName: "",
        workEmail: "",
        phoneCountryCode: "61",
        phoneNumber: "",
        messageNote: "",
        preferredDate: "",
        preferredTime: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };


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

    const handleProceedToPayment = async (e) => {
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

<<<<<<< Updated upstream
            // Set amount to 159 USD
=======
>>>>>>> Stashed changes
            const amountUsd = 159;

            const orderResponse = await api.post("/payment/order", {
                amount: amountUsd,
                currency: "USD",
                notes: {
                    fullName: form.fullName,
                    workEmail: form.workEmail,
                    phone: form.phoneCountryCode ? `+${form.phoneCountryCode} ${form.phoneNumber}` : form.phoneNumber,
                    preferredDate: form.preferredDate,
                    preferredTime: form.preferredTime,
                    messageNote: form.messageNote,
                    source: "career_consultation",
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
                name: "Crewdex",
                description: "Professional Career Consultation",
                order_id: order.id,
                prefill: {
                    name: form.fullName,
                    email: form.workEmail,
                    contact: form.phoneNumber,
                },
                notes: order.notes,
                handler: async function (response) {
                    try {
                        const verifyRes = await api.post("/payment/verify", {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        if (verifyRes.data?.isValid) {
<<<<<<< Updated upstream
                            try {
                                await api.post("/consultations", {
                                    ...form,
                                    razorpayOrderId: order.id,
                                    razorpayPaymentId: response.razorpay_payment_id,
                                    amount: amountUsd
                                });
                            } catch (err) {
                                console.error("Failed to save consultation booking:", err);
                            }
                            setSubmitted(true);
=======
                            navigate("/career-consultation-form");
>>>>>>> Stashed changes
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
                theme: {
                    color: "#1d4ed8",
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.on("payment.failed", function () {
                setError("Payment failed or was cancelled. Please try again.");
                setLoading(false);
            });
            rzp.open();
        } catch (err) {
            console.error("Error during payment process:", err);
            setError("Something went wrong while starting payment. Please try again.");
            setLoading(false);
        }
    };

    return (
        <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased min-h-screen">
            <section className="pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-8 lg:pb-20 bg-white dark:bg-background-dark">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        to="/advisory"
                        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-white font-medium text-sm mb-4 lg:mb-6 transition-colors"
                        aria-label="Go back"
                    >
                        <span className="material-symbols-outlined text-xl">arrow_back</span>
                        Back
                    </Link>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
                        {/* Left: Consultation Fee / Payment card */}
                        <div className="order-1 lg:order-1 flex flex-col">
                            {/* Image above card - desktop only */}
                            <div className="hidden lg:block mb-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg aspect-[16/10] bg-slate-100 dark:bg-slate-800/50 shrink-0">
                                <img
                                    src="/images/career_consultant.jpeg"
                                    alt="Career consultation"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1 min-h-0 flex flex-col bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl p-8 md:p-10 text-center lg:text-left">
                                <p className="text-primary font-bold text-sm uppercase tracking-widest mb-3">Consultation Fee</p>
                                <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-2 mb-2">
                                    <span className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">$159</span>
                                    <span className="text-sm font-medium text-slate-400 dark:text-slate-500 uppercase">USD</span>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Comprehensive advisory for ambitious maritime leaders.</p>

                                <p className="text-slate-800 dark:text-slate-200 font-semibold text-sm mb-3 text-left">Session Includes:</p>
                                <div className="space-y-2 mb-4 text-left">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 text-lg">schedule</span>
                                        <span className="text-sm text-slate-700 dark:text-slate-300">1 Hour 30 Min — Private Expert Consultation</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary text-lg">card_giftcard</span>
                                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">BONUS: 30-Min Follow-Up Strategy Session — On Us</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-4 text-left">
                                    {[
                                        "Private 1-on-1 Session",
                                        "Pathway Strategic Planning",
                                        "Complimentary 30-Min Follow-Up Strategy Session",
                                        "Personalized Career Guidance",
                                        "Professional Recommendations",
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-lg shrink-0">check_circle</span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-xs italic">Your follow-up session is our commitment to your success — included at no extra cost.</p>
                            </div>
                        </div>

                        {/* Right: Schedule Your Consultation form */}
                        <div id="consultation-form" className="order-2 lg:order-2 flex flex-col">
                            <>
                                    <div className="mb-8 shrink-0">
                                        <span className="inline-block px-4 py-2 mb-4 text-[11px] font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800/80 rounded-full border border-slate-200/60 dark:border-slate-700">
                                            Career Advisory
                                        </span>
                                        <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl font-bold text-slate-900 dark:text-white leading-[1.15] tracking-tight mb-3">
                                            <span className="block">Schedule Your</span>
                                            <span className="block pl-0 sm:pl-1">Consultation</span>
                                        </h1>
                                        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
                                            One-on-one career advisory with our maritime experts.
                                        </p>
                                    </div>

                                    <div className="flex-1 min-h-0 flex flex-col bg-white dark:bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
                                        {submitted ? (
                                            <div className="py-12 text-center">
                                                <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Request Received</h3>
                                                <p className="text-slate-600 dark:text-slate-400 mb-6">We&apos;ll confirm your consultation slot and payment details shortly.</p>
                                                <Link to="/contact" className="text-primary font-semibold hover:underline">Back to Contact</Link>
                                            </div>
                                        ) : (
                                            <form onSubmit={handleProceedToPayment} className="space-y-6">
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
                                                        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.form?.requestSubmit(); }} className="flex-1 min-w-[8rem] px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="412 345 678" type="tel" required />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
<<<<<<< Updated upstream
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Scheduling</h3>
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Date</label>
                                            <DatePicker
                                                id="preferredDate-picker"
                                                selected={form.preferredDate ? (() => { const [y, m, d] = form.preferredDate.split("-").map(Number); return new Date(y, m - 1, d); })() : null}
                                                onChange={(date) => {
                                                    if (!date) { setForm((prev) => ({ ...prev, preferredDate: "" })); return; }
                                                    const y = date.getFullYear(), m = String(date.getMonth() + 1).padStart(2, "0"), d = String(date.getDate()).padStart(2, "0");
                                                    setForm((prev) => ({ ...prev, preferredDate: `${y}-${m}-${d}` }));
                                                }}
                                                minDate={minConsultationDate}
                                                dateFormat="dd-MM-yyyy"
                                                placeholderText="dd-mm-yyyy"
                                                className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                                dayClassName={(date) => isBookedDate(date, minConsultationDate) ? "consultation-day-booked" : ""}
                                                showMonthDropdown
                                                showYearDropdown
                                                dropdownMode="select"
                                                isClearable
                                            />
                                            <input type="hidden" name="preferredDate" value={form.preferredDate} required readOnly aria-hidden="true" tabIndex={-1} />
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Consultations open from 28 days from today. Earlier dates are fully booked.</p>
=======
                                        <div>
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Scheduling</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <div className="space-y-1.5">
                                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Date</label>
                                                    <DatePicker
                                                        id="preferredDate-picker"
                                                        selected={form.preferredDate ? (() => { const [y, m, d] = form.preferredDate.split("-").map(Number); return new Date(y, m - 1, d); })() : null}
                                                        onChange={(date) => {
                                                        if (!date) { setForm((prev) => ({ ...prev, preferredDate: "" })); return; }
                                                        const y = date.getFullYear(), m = String(date.getMonth() + 1).padStart(2, "0"), d = String(date.getDate()).padStart(2, "0");
                                                        setForm((prev) => ({ ...prev, preferredDate: `${y}-${m}-${d}` }));
                                                    }}
                                                        minDate={minConsultationDate}
                                                        dateFormat="dd-MM-yyyy"
                                                        placeholderText="dd-mm-yyyy"
                                                        className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                                        dayClassName={(date) => isBookedDate(date, minConsultationDate) ? "consultation-day-booked" : ""}
                                                        showMonthDropdown
                                                        showYearDropdown
                                                        dropdownMode="select"
                                                        isClearable
                                                    />
                                                    <input type="hidden" name="preferredDate" value={form.preferredDate} required readOnly aria-hidden="true" tabIndex={-1} />
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Consultations open from 19 days from today.</p>
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Time</label>
                                                    <select name="preferredTime" value={form.preferredTime} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" required>
                                                        <option value="">Select time (UTC)</option>
                                                        <option value="05:00">05:00 UTC</option>
                                                        <option value="07:00">07:00 UTC</option>
                                                        <option value="09:00">09:00 UTC</option>
                                                        <option value="11:00">11:00 UTC</option>
                                                        <option value="13:00">13:00 UTC</option>
                                                        <option value="17:00">17:00 UTC</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="space-y-1.5 mt-3">
                                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message note</label>
                                                <textarea name="messageNote" value={form.messageNote} onChange={handleChange} rows={2} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="Any message or note for us..." />
                                            </div>
>>>>>>> Stashed changes
                                        </div>
                                        <div className="pt-2 space-y-3">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setDemoPaymentStatus("processing");
                                                    setTimeout(() => {
                                                        setDemoPaymentStatus("success");
                                                        navigate("/career-consultation-form");
                                                    }, 1500);
                                                }}
                                                disabled={demoPaymentStatus === "processing"}
                                                className="w-full py-3 border-2 border-primary/30 text-primary dark:text-white font-semibold rounded-lg hover:bg-primary/5 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                                            >
                                                {demoPaymentStatus === "processing" && (
                                                    <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
                                                )}
                                                {demoPaymentStatus === "success" ? "Demo payment successful" : demoPaymentStatus === "processing" ? "Processing demo..." : "Demo Payment"}
                                                {demoPaymentStatus === "success" && (
                                                    <span className="material-symbols-outlined text-lg text-emerald-500">check_circle</span>
                                                )}
                                            </button>
                                            {demoPaymentStatus === "success" && (
                                                <p className="text-sm text-emerald-600 dark:text-emerald-400 text-center">No real charge. Use &quot;Pay Now&quot; for actual booking.</p>
                                            )}
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 disabled:bg-primary/60 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                            >
                                                {loading ? "Processing Payment..." : "Pay Now"}
                                                {!loading && (
                                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                                )}
                                            </button>
                                            {error && (
                                                <p className="mt-3 text-sm text-red-600 dark:text-red-400 text-center">
                                                    {error}
                                                </p>
                                            )}
                                        </div>
                                    </form>
                                        )}
                                    </div>
                                    <p className="mt-4">
                                        <Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium">← Contact Us</Link>
                                    </p>
                            </>
                        </div>
                    </div>
                </div>
            </section>
            <style>{`
                .consultation-day-booked.react-datepicker__day {
                    background-color: rgba(148, 163, 184, 0.3);
                    color: #64748b;
                    cursor: not-allowed;
                    text-decoration: line-through;
                }
                .consultation-day-booked.react-datepicker__day:hover {
                    background-color: rgba(148, 163, 184, 0.3);
                }
            `}</style>
        </main>
    );
}
