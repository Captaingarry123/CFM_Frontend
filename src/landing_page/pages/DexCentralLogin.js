import { Link } from "react-router-dom";

const DexCentralItems = [
    {
        to: "/client/login?force=1",
        label: "Client Login",
        icon: "person",
        description: "Client portal — choose HR/Crewing, Operational/Technical, Finance, and more",
    },
    {
        to: "/vessel/login?force=1",
        label: "Vessel Login",
        icon: "sailing",
        description: "Onboard vessel access and operations",
    },
    {
        to: "/admin/login?force=1",
        label: "Admin Login",
        icon: "admin_panel_settings",
        description: "Admin portal — system setup, user management, and security controls",
    },
    {
        to: "/partner/login?force=1",
        label: "External Partner Login",
        icon: "handshake",
        description: "Portal for external collaborators, vendors, and partners",
    },
];

export default function DexCentralLogin() {
    return (
        <main
            className="relative font-display text-slate-800 dark:text-slate-200 antialiased min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("/images/login-portal-bg.png")' }}
        >
            <div className="absolute inset-0 bg-white/25 dark:bg-slate-950/35" aria-hidden="true" />
            <section className="relative z-10 pt-16 pb-12 px-4 sm:px-5 lg:px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-center">
                        <div className="w-full max-w-3xl">
                            <div className="text-center mb-7">
                                <p className="text-[10px] font-black text-primary/70 uppercase tracking-[0.18em] mb-2">
                                    DexCentral Login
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
                                    {DexCentralItems.map((item) => (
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
                                    ))}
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

        </main>
    );
}
