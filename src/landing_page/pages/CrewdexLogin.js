import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "../../components/common/Modal";
import ClientPortalGrid from "../../components/ClientPortalGrid";

const PROCUREMENT_URL = "https://procurement-frontend-yana.onrender.com/";

const crewdexItems = [
    {
        to: "/admin/login",
        label: "Admin Login",
        icon: "admin_panel_settings",
        description: "Platform administration and fleet oversight",
    },
    {
        to: "/client/login",
        label: "Client Login",
        icon: "person",
        description: "Client portal — choose HR/Crewing, Technical, Finance, and more",
        openClientPortalModal: true,
    },
    {
        to: "/vessel/login",
        label: "Vessel Login",
        icon: "sailing",
        description: "Onboard vessel access and operations",
    },
    {
        to: "/operation/login",
        label: "Operation Login",
        icon: "precision_manufacturing",
        description: "Operations team dashboard",
    },
];

export default function CrewdexLogin() {
    const navigate = useNavigate();
    const [clientPortalOpen, setClientPortalOpen] = useState(false);

    return (
        <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased min-h-[calc(100vh-5rem)]">
            <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-10">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-[11px] font-black text-primary/70 uppercase tracking-[0.25em] mb-3">
                            Crewdex Login
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
                            Sign in to Crewdex
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 text-base max-w-lg mx-auto">
                            Choose your portal below. You will be taken to the secure login page for that role.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-primary/10 dark:border-white/10 bg-white dark:bg-slate-900/40 shadow-xl shadow-primary/5 p-6 sm:p-8">
                        <p className="text-[10px] font-black text-primary/70 uppercase tracking-[0.2em] mb-4">
                            Crewdex Login
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {crewdexItems.map((item) =>
                                item.openClientPortalModal ? (
                                    <button
                                        key={item.label}
                                        type="button"
                                        onClick={() => setClientPortalOpen(true)}
                                        className="group flex items-start gap-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-4 text-left transition-all hover:border-primary/30 hover:bg-primary/[0.06] dark:hover:bg-primary/10"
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
                                        className="group flex items-start gap-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-4 transition-all hover:border-primary/30 hover:bg-primary/[0.06] dark:hover:bg-primary/10"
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

                        <div className="h-px bg-slate-200 dark:bg-white/10 my-8" aria-hidden />

                        <p className="text-[10px] font-black text-primary/70 uppercase tracking-[0.2em] mb-4">
                            Procurement
                        </p>
                        <a
                            href={PROCUREMENT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start justify-between gap-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-4 transition-all hover:border-primary/30 hover:bg-primary/[0.06] dark:hover:bg-primary/10"
                        >
                            <span className="flex items-start gap-4 min-w-0">
                                <span className="material-symbols-outlined text-2xl text-primary/80 shrink-0 mt-0.5 opacity-90 group-hover:scale-105 transition-transform">
                                    shopping_cart
                                </span>
                                <span className="text-left min-w-0">
                                    <span className="block text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary">
                                        Procurement Login
                                    </span>
                                    <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                                        Opens the procurement marketplace in a new tab
                                    </span>
                                </span>
                            </span>
                            <span className="material-symbols-outlined text-lg text-slate-400 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                                open_in_new
                            </span>
                        </a>
                    </div>

                    <p className="text-center mt-10">
                        <Link
                            to="/"
                            className="text-sm font-bold text-primary hover:text-primary/80 underline underline-offset-2"
                        >
                            Back to home
                        </Link>
                    </p>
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
