import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../utils/api";

export default function TrackConsultation() {
    const [searchParams] = useSearchParams();
    const cid = (searchParams.get("cid") || "").trim().toUpperCase();
    const [consultation, setConsultation] = useState(null);
    const [loading, setLoading] = useState(!!cid);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!cid || !cid.trim()) {
            setLoading(false);
            return;
        }
        let cancelled = false;
        const fetchByConsultationId = async () => {
            try {
                setError("");
                setLoading(true);
                const res = await api.get(`/consultations/track/${encodeURIComponent(cid.trim())}`);
                if (!cancelled && res.data) setConsultation(res.data);
            } catch (err) {
                if (!cancelled) {
                    setConsultation(null);
                    setError(err.response?.data?.message || "Consultation not found. Please check your ID and try again.");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        fetchByConsultationId();
        return () => { cancelled = true; };
    }, [cid]);

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
                <Link to="/advisory" className="inline-flex items-center gap-2 text-primary dark:text-primary/80 font-medium mb-8 hover:underline">
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                    Back to Advisory
                </Link>
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg p-6 sm:p-8">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Track your consultation documents</h1>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
                        Consultation ID: <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{cid || "—"}</span>
                    </p>

                    {loading && (
                        <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                            <span className="material-symbols-outlined animate-spin">progress_activity</span>
                            Looking up your consultation…
                        </div>
                    )}

                    {error && !loading && (
                        <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-3 text-red-800 dark:text-red-200 text-sm">
                            {error}
                        </div>
                    )}

                    {consultation && !loading && (
                        <div className="space-y-6">
                            {/* Fixed Crewdex invoice (fetched from API) */}
                            {consultation.invoice && (
                                <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 p-4">
                                    <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-200 mb-3 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">receipt_long</span>
                                        Invoice
                                    </h2>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div><span className="text-slate-500 dark:text-slate-400">Invoice No</span><p className="font-mono font-semibold text-slate-900 dark:text-white">{consultation.invoice.invoiceNumber}</p></div>
                                        <div><span className="text-slate-500 dark:text-slate-400">Amount</span><p className="font-semibold text-slate-900 dark:text-white">${consultation.invoice.amountUsd} {consultation.invoice.currency}</p></div>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-3">This fixed Crewdex invoice was sent to your registered email. Check your inbox (and spam) for the invoice from Crewdex.</p>
                                </div>
                            )}
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div><span className="text-slate-500 dark:text-slate-400">Name</span><p className="font-medium text-slate-900 dark:text-white">{consultation.fullName}</p></div>
                                <div><span className="text-slate-500 dark:text-slate-400">Status</span><p className="font-medium text-slate-900 dark:text-white">{consultation.status || "—"}</p></div>
                                <div className="col-span-2"><span className="text-slate-500 dark:text-slate-400">Preferred session</span><p className="font-medium text-slate-900 dark:text-white">{consultation.preferredDate} {consultation.preferredTime}</p></div>
                            </div>
                            <div>
                                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Documents shared for your session</h2>
                                {consultation.attachments && consultation.attachments.length > 0 ? (
                                    <ul className="space-y-2">
                                        {consultation.attachments.map((att, index) => (
                                            <li key={index}>
                                                <a
                                                    href={att.fileUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 text-sm text-primary dark:text-primary/90 hover:underline font-medium"
                                                >
                                                    <span className="material-symbols-outlined text-lg">description</span>
                                                    {att.fileName || `Document ${index + 1}`}
                                                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2">
                                        No documents have been shared for this consultation yet. We will add them before or after your session.
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {!cid && !loading && (
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            Enter your 8-character Consultation ID on the <Link to="/advisory" className="text-primary font-medium hover:underline">Advisory page</Link> to view your documents.
                        </p>
                    )}
                </div>
            </div>
        </main>
    );
}
