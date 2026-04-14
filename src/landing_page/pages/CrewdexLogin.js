import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Modal from "../../components/common/Modal";
import ClientPortalGrid from "../../components/ClientPortalGrid";

const crewdexItems = [
    {
        to: "/client/login",
        label: "Client Login",
        icon: "person",
        description: "Client portal — choose HR/Crewing, Operational/Technical, Finance, and more",
        openClientPortalModal: true,
    },
    {
        to: "/vessel/login",
        label: "Vessel Login",
        icon: "sailing",
        description: "Onboard vessel access and operations",
    },
];

export default function CrewdexLogin() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [clientPortalOpen, setClientPortalOpen] = useState(false);
    const shouldOpenClientPortal = searchParams.get("openClientPortal") === "1";

    useEffect(() => {
        if (!shouldOpenClientPortal) return;

        setClientPortalOpen(true);
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("openClientPortal");
        setSearchParams(nextParams, { replace: true });
    }, [searchParams, setSearchParams, shouldOpenClientPortal]);

    return (
        <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased min-h-[calc(100vh-5rem)]">
            <section className="pt-16 pb-12 px-4 sm:px-5 lg:px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="rounded-2xl border border-primary/10 dark:border-white/10 bg-white/80 dark:bg-slate-900/35 shadow-lg shadow-primary/5 p-6 sm:p-8">
                            <p className="text-[10px] font-black text-primary/70 uppercase tracking-[0.22em] mb-3">
                                Crewdex Login
                            </p>
                            <h1 className="text-3xl sm:text-[2.1rem] font-black text-slate-900 dark:text-white tracking-tight mb-3">
                                Sign in to Crewdex
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed mb-6">
                                Choose the correct portal for your role and continue with secure authentication.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-3">
                                    <span className="material-symbols-outlined text-primary/80 mt-0.5">
                                        verified_user
                                    </span>
                                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-snug">
                                        Role-based secure access for client teams and vessel users.
                                    </p>
                                </div>
                                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-3">
                                    <span className="material-symbols-outlined text-primary/80 mt-0.5">
                                        schedule
                                    </span>
                                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-snug">
                                        Quick onboarding to operations, staffing, and technical workflows.
                                    </p>
                                </div>
                                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-3">
                                    <span className="material-symbols-outlined text-primary/80 mt-0.5">
                                        support_agent
                                    </span>
                                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-snug">
                                        Need help? Contact your Crewdex administrator for portal access.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="text-center mb-7">
                                <p className="text-[10px] font-black text-primary/70 uppercase tracking-[0.18em] mb-2">
                                    Crewdex Login
                                </p>
                                <h2 className="text-2xl sm:text-[1.85rem] font-black text-slate-900 dark:text-white tracking-tight mb-2">
                                    Choose Your Portal
                                </h2>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">
                                    You will be redirected to the secure login page.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-primary/10 dark:border-white/10 bg-white dark:bg-slate-900/40 shadow-xl shadow-primary/5 p-5 sm:p-6">
                                <div className="grid sm:grid-cols-2 gap-2.5">
                                    {crewdexItems.map((item) =>
                                        item.openClientPortalModal ? (
                                            <button
                                                key={item.label}
                                                type="button"
                                                onClick={() => setClientPortalOpen(true)}
                                                className="group flex items-start gap-3.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-3 text-left transition-all hover:border-primary/30 hover:bg-primary/[0.06] dark:hover:bg-primary/10"
                                            >
                                                <span className="material-symbols-outlined text-2xl text-primary/80 shrink-0 mt-0.5 opacity-90 group-hover:scale-105 transition-transform">
                                                    {item.icon}
                                                </span>
                                                <span className="text-left min-w-0">
                                                    <span className="block text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white">
                                                        {item.label}
                                                    </span>
                                                    <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                                                        {item.description}
                                                    </span>
                                                </span>
                                            </button>
                                        ) : (
                                            <Link
                                                key={item.to}
                                                to={item.to}
                                                className="group flex items-start gap-3.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-3 transition-all hover:border-primary/30 hover:bg-primary/[0.06] dark:hover:bg-primary/10"
                                            >
                                                <span className="material-symbols-outlined text-2xl text-primary/80 shrink-0 mt-0.5 opacity-90 group-hover:scale-105 transition-transform">
                                                    {item.icon}
                                                </span>
                                                <span className="text-left min-w-0">
                                                    <span className="block text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white">
                                                        {item.label}
                                                    </span>
                                                    <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                                                        {item.description}
                                                    </span>
                                                </span>
                                            </Link>
                                        )
                                    )}
                                </div>
                            </div>

                            <p className="text-center mt-7">
                                <Link
                                    to="/"
                                    className="text-sm font-bold text-primary hover:text-primary/80 underline underline-offset-2"
                                >
                                    Back to home
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Modal
                isOpen={clientPortalOpen}
                onClose={() => setClientPortalOpen(false)}
                title="Client Login"
                size="lg"
            >
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Select your department portal. You will be asked for email and password on the next screen.
                </p>
                <button
                    type="button"
                    onClick={() => {
                        navigate("/client/login?main=1");
                        setClientPortalOpen(false);
                    }}
                    className="w-full mb-4 rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-center text-primary-700 font-semibold hover:bg-primary-100 transition-colors"
                >
                    Main Client Login
                </button>
                <ClientPortalGrid
                    onSelect={(id) => {
                        navigate(`/client/login?portal=${encodeURIComponent(id)}`);
                        setClientPortalOpen(false);
                    }}
                />
            </Modal>
        </main>
    );
}
