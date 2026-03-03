import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import api from "../../utils/api";

// Min date = 28 days from today; dates before that show as "booked"
function getMinConsultationDate() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const min = new Date(today);
    min.setDate(min.getDate() + 28);
    return min;
}

function isBookedDate(date, minDate) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d >= today && d < minDate;
}

export default function ScheduleConsultation() {
    const minConsultationDate = useMemo(getMinConsultationDate, []);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        fullName: "",
        workEmail: "",
        phoneCountryCode: "61",
        phoneNumber: "",
        messageNote: "",
        preferredDate: "",
        preferredTime: "",
        timezone: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleCountryCodeInput = (e) => {
        const digits = e.target.value.replace(/\D/g, "");
        setForm((prev) => ({ ...prev, phoneCountryCode: digits }));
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

            // Razorpay India accounts only support INR.
            // Set to ₹1 for testing — increase for production.
            const amountInr = 1;

            const orderResponse = await api.post("/payment/order", {
                amount: amountInr,
                currency: "INR",
                notes: {
                    fullName: form.fullName,
                    workEmail: form.workEmail,
                    phone: `+${form.phoneCountryCode} ${form.phoneNumber}`,
                    preferredDate: form.preferredDate,
                    preferredTime: form.preferredTime,
                    timezone: form.timezone,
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
                            const notes = order.notes || {};
                            const createRes = await api.post("/consultations", {
                                fullName: notes.fullName || form.fullName,
                                workEmail: notes.workEmail || form.workEmail,
                                phone: notes.phone || `+${form.phoneCountryCode} ${form.phoneNumber}`,
                                countryCode: form.phoneCountryCode || undefined,
                                preferredDate: notes.preferredDate || form.preferredDate,
                                preferredTime: notes.preferredTime || form.preferredTime,
                                timezone: notes.timezone || form.timezone,
                                messageNote: notes.messageNote || form.messageNote,
                                razorpayOrderId: response.razorpay_order_id,
                                razorpayPaymentId: response.razorpay_payment_id,
                                amount: order.amount ? Math.round(Number(order.amount) / 100) : 1,
                            });
                            const consultation = createRes.data?.consultation;
                            if (consultation?._id) {
                                sessionStorage.setItem("latestConsultationId", consultation._id);
                                if (consultation.consultationId) sessionStorage.setItem("latestConsultationInvoiceId", consultation.consultationId);
                                navigate("/career-consultation-form");
                                return;
                            }
=======
>>>>>>> Stashed changes
                            setSubmitted(true);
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
<<<<<<< Updated upstream
            <section className="py-12 md:py-16 lg:py-20 bg-white dark:bg-background-dark">
                <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
                    <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
                        {/* Left column: Consultant + Fee + Session Includes */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 aspect-[4/3]">
                                <img
                                    src="/images/career_consultant.jpeg"
                                    alt="Career consultant"
                                    className="w-full h-full object-cover object-top"
                                />
                                <div className="absolute bottom-0 left-0 right-0 py-2 px-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur text-center">
                                </div>
                            </div>
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-6 shadow-sm">
                                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2">Consultation Fee</p>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">₹1 <span className="text-base font-semibold text-slate-500 dark:text-slate-400 uppercase">rupees</span></p>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">Comprehensive advisory for ambitious maritime leaders.</p>
                            </div>
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-6 shadow-sm">
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-4">Session Includes:</p>
                                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                                    <li className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-slate-500 text-lg shrink-0">schedule</span>
                                        <span>1 Hour 30 Min — Private Expert Consultation</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-slate-500 text-lg shrink-0">card_giftcard</span>
                                        <span>BONUS: 30-Min Follow-Up Strategy Session — On Us</span>
                                    </li>
                                    {["Private 1-on-1 Session", "Pathway Strategic Planning", "Complimentary 30-Min Follow-Up Strategy Session", "Personalized Career Guidance", "Professional Recommendations"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <span className="material-symbols-outlined text-primary text-lg shrink-0">check_circle</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Right column: Book Your Session form */}
                        <div className="lg:col-span-3">
                            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-6 md:p-8 shadow-lg">
                                {submitted ? (
                                    <div className="py-12 text-center">
                                        <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Request Received</h3>
                                        <p className="text-slate-600 dark:text-slate-400 mb-6">We&apos;ll confirm your consultation slot and payment details shortly.</p>
                                        <Link to="/contact" className="text-primary font-semibold hover:underline">Back to Contact</Link>
                                    </div>
                                ) : (
                                    <>
                                        <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800 rounded-full">Career Advisory</span>
                                        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">Book Your Session</h1>
                                        <p className="text-slate-600 dark:text-slate-400 mb-8">One-on-one career advisory with our maritime experts.</p>

                                        <form onSubmit={handleProceedToPayment} className="space-y-6">
                                            <div>
                                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Basic Details</h3>
                                                <div className="space-y-4">
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                        <div className="space-y-2">
                                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                                            <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John Doe" type="text" required />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Work Email</label>
                                                            <input name="workEmail" value={form.workEmail} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="j.doe@company.com" type="email" required />
                                                        </div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number (with country code)</label>
                                                        <div className="flex gap-2">
                                                            <select name="phoneCountryCode" value={form.phoneCountryCode} onChange={handleChange} className="w-[140px] sm:w-[160px] px-3 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm font-medium">
                                                                {COUNTRY_CODES.map(({ code, label }) => (
                                                                    <option key={code || "other"} value={code}>{label}</option>
                                                                ))}
                                                            </select>
                                                            <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.form?.requestSubmit(); }} className="flex-1 min-w-0 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="412 345 678" type="tel" required />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div>
                                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">Scheduling</h3>
                                                <div className="grid sm:grid-cols-2 gap-4">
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
                                                            className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                                            dayClassName={(date) => isBookedDate(date, minConsultationDate) ? "consultation-day-booked" : ""}
                                                            showMonthDropdown
                                                            showYearDropdown
                                                            dropdownMode="select"
                                                            isClearable
                                                        />
                                                        <input type="hidden" name="preferredDate" value={form.preferredDate} required readOnly aria-hidden="true" tabIndex={-1} />
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1"></p>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Time</label>
                                                        <select name="preferredTime" value={form.preferredTime} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" required>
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
                                                <div className="space-y-2 mt-4">
                                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Timezone</label>
                                                    <input name="timezone" value={form.timezone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="e.g. Australia/Sydney, Asia/Kolkata" type="text" />
                                                </div>
                                                <div className="space-y-2 mt-4">
                                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                                                    <textarea name="messageNote" value={form.messageNote} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="Any message or note for us..." />
                                                </div>
                                            </div>
                                            <div className="pt-2">
                                                <button
                                                    type="submit"
                                                    disabled={loading}
                                                    className="w-full py-4 bg-slate-900 dark:bg-slate-800 text-white font-bold rounded-lg hover:bg-primary dark:hover:bg-primary transition-all shadow-lg flex items-center justify-center gap-2"
                                                >
                                                    {loading ? "Processing Payment..." : "Pay Now"}
                                                    {!loading && (
                                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                                    )}
                                                </button>
                                                {error && (
                                                    <p className="mt-3 text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
                                                )}
                                            </div>
                                        </form>
                                    </>
                                )}
                            </div>
                            <p className="mt-6 text-center">
                                <Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium">← Contact Us</Link>
                            </p>
                        </div>
=======
            <section className="py-16 md:py-24 bg-white dark:bg-background-dark">
                <div className="max-w-2xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 rounded-full">Career Advisory</span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Schedule Your Consultation</h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400">One-on-one career advisory with our maritime experts.</p>
>>>>>>> Stashed changes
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
                                        </div>
                                        <div className="space-y-2">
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
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Timezone</label>
                                            <input name="timezone" value={form.timezone} onChange={handleChange} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="e.g. Australia/Sydney, Asia/Kolkata" type="text" />
                                        </div>
                                    </div>
                                    <div className="space-y-2 mt-4">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message note</label>
                                        <textarea name="messageNote" value={form.messageNote} onChange={handleChange} rows={2} className="w-full px-4 py-3 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="Any message or note for us..." />
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 disabled:bg-primary/60 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                                    >
                                        {loading ? "Processing Payment..." : "Proceed to Payment"}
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
                    <p className="mt-6 text-center">
                        <Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium">← Contact Us</Link>
                    </p>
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
