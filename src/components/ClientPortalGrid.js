import { CLIENT_LOGIN_PORTALS } from '../constants/clientLoginPortals';

/**
 * Grid of client department portals (HR/Crewing, Technical, Finance, etc.)
 */
export default function ClientPortalGrid({ onSelect, className = '' }) {
    return (
        <div className={`grid sm:grid-cols-2 gap-3 ${className}`}>
            {CLIENT_LOGIN_PORTALS.map((p) => (
                <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelect(p.id)}
                    className="group flex items-start gap-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/80 dark:bg-slate-800/30 px-4 py-4 text-left transition-all hover:border-primary/30 hover:bg-primary/[0.06] dark:hover:bg-primary/10"
                >
                    <span className="material-symbols-outlined text-2xl text-primary/80 shrink-0 mt-0.5 opacity-90 group-hover:scale-105 transition-transform">
                        {p.icon}
                    </span>
                    <span className="min-w-0">
                        <span className="block text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white">
                            {p.label}
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                            {p.description}
                        </span>
                    </span>
                </button>
            ))}
        </div>
    );
}
