import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../../utils/api";

export default function Contact() {
    const [fullName, setFullName] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);

        if (!fullName || !email || !message) {
            setStatus({ type: "error", message: "Please fill in your name, email and message." });
            return;
        }

        try {
            setSubmitting(true);
            const response = await api.post("/contact", {
                fullName,
                companyName,
                email,
                message,
            });

            if (response.data?.success) {
                setStatus({ type: "success", message: "Thank you! Your message has been sent." });
                setFullName("");
                setCompanyName("");
                setEmail("");
                setMessage("");
            } else {
                setStatus({ type: "error", message: response.data?.message || "Failed to send message. Please try again." });
            }
        } catch (error) {
            console.error("Contact form submit error:", error);
            setStatus({ type: "error", message: error.response?.data?.message || "Failed to send message. Please try again." });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased">
            <section className="py-14 bg-white dark:bg-background-dark">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 rounded-full">Support Center</span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Get in Touch with our<br />Maritime Experts</h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Whether you&apos;re managing a local fleet or global operations, our team is here to help you optimize your crew management.</p>
                    </div>
                    <div className="grid lg:grid-cols-12 gap-12 items-start">
                        <div className="lg:col-span-7 bg-white dark:bg-slate-900/50 p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                        <input
                                            className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                            placeholder="John Doe"
                                            type="text"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            required
                                        />
                                    </div> 
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Company Name</label>
                                        <input
                                            className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                            placeholder="Maritime Logistics Ltd."
                                            type="text"
                                            value={companyName}
                                            onChange={(e) => setCompanyName(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Work Email</label>
                                    <input
                                        className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                        placeholder="j.doe@company.com"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                              
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                                    <textarea
                                        className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                                        placeholder="Tell us more about your fleet requirements..."
                                        rows={2}
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                                {status && (
                                    <p
                                        className={`text-sm ${
                                            status.type === "success" ? "text-emerald-600" : "text-red-500"
                                        }`}
                                    >
                                        {status.message}
                                    </p>
                                )}
                                <button
                                    className="w-full py-4 bg-primary text-white font-bold rounded hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                                    type="submit"
                                    disabled={submitting}
                                >
                                    {submitting ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        </div>
                        <div className="lg:col-span-5 space-y-8">
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Direct Support</h3>
                                <div className="grid gap-4">
                                    <div className="flex items-start gap-4 p-5 bg-primary/5 rounded-lg border border-primary/10">
                                        <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded flex items-center justify-center text-primary shadow-sm">
                                            <span className="material-symbols-outlined">email</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white">Email Us</p>
                                            <p className="text-slate-600 dark:text-slate-400 text-sm">support@crewdex.com.au</p>
                                            <p className="text-slate-600 dark:text-slate-400 text-sm">Response within 24 hours</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-5 bg-primary/5 rounded-lg border border-primary/10">
                                        <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded flex items-center justify-center text-primary shadow-sm">
                                            <span className="material-symbols-outlined">headset_mic</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white">Knowledge Base</p>
                                            <Link to="#" className="text-primary text-sm font-medium hover:underline">Access Help Center →</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {/* <h3 className="text-xl font-bold text-slate-900 dark:text-white">Global Offices</h3> */}
                                <div className="space-y-6">
                                    <div className="flex items-start gap-3">
                                        {/* <span className="material-symbols-outlined text-primary mt-1">location_on</span> */}
                                        <div>
                                            {/* <p className="font-bold text-slate-900 dark:text-white">Singapore Headquarters</p> */}
                                            {/* <p className="text-slate-600 dark:text-slate-400 text-sm">12 Marina View, Asia Square Tower 2<br />Singapore 018961</p> */}
                                        </div>
                                    </div>

                                    {/* <span className="material-symbols-outlined text-primary mt-1">location_on</span> */}
                                    <div>
                                        {/* <p className="font-bold text-slate-900 dark:text-white">Hamburg Office</p> */}
                                        {/* <p className="text-slate-600 dark:text-slate-400 text-sm">HafenCity, Am Sandtorkai 74<br />20457 Hamburg, Germany</p> */}

                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Connect with us</h3>
                                <div className="flex gap-4">
                                    <Link className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" to="#">
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
                                    </Link>
                                    <Link className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all" to="#">
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 bg-primary/5 dark:bg-slate-900/30">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <div className="bg-white dark:bg-background-dark p-12 rounded-2xl shadow-xl shadow-primary/5 border border-primary/10 relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 dark:text-white">Ready to modernize your fleet?</h2>
                            <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto">Join hundreds of ship managers who trust Crewdex to manage their most valuable asset—their crew.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">Request Personalized Demo</button>
                                <Link to="/pricing" className="px-8 py-4 bg-transparent text-primary font-bold border-2 border-primary rounded-lg hover:bg-primary/5 transition-all inline-block text-center">View Pricing</Link>
                            </div>
                            <p className="mt-8 text-sm text-slate-500 font-medium">Trusted by leading ship managers worldwide</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
