import { Link } from "react-router-dom";

const plans = [
  {
    id: "enterprise",
    icon: "🏢",
    name: "Enterprise",
    desc: "Full-suite maritime operations for large-scale fleets.",
    monthly: null,
    annual: null,
    setup: "Custom",
    crew: "Unlimited",
    vessels: "Unlimited",
    featured: false,
    isEnterprise: true,
    modules: [
      {
        label: "👥 Crew & Fleet",
        items: [
          "Unlimited crew profiles & vessels",
          "Custom integrations & SSO",
          "24/7 phone & priority support",
          "SLA guarantee & on-site training",
          "Master View (Staff Monitor) dashboard",
          "Vessel login — daily crew list, provisions & appraisals",
          "Hiring portal access",
        ],
      },
      {
        label: "💰 Payroll Suite",
        items: [
          "Country-wise customised payroll — tax, currency & compliance per flag state",
          "Multi-currency salary disbursement",
          "CBA / ITF / union-compliant pay scales",
          "Allotment & remittance management",
          "Custom quote always",
        ],
      },
      {
        label: "🛒 Procurement & Inventory",
        items: [
          "Procurement Marketplace — approved maritime suppliers",
          "RFQ, PO & invoice management",
          "Inventory Management — spares, consumables & bonded stores",
          "Port-wise stock tracking & reorder alerts",
        ],
      },
      {
        label: "⚙️ PMS & MOMS",
        items: [
          "PMS — Planned Maintenance System",
          "MOMS — Maritime Operations Management System",
          "Defect reporting & corrective actions",
          "Class & flag state compliance tracking",
        ],
      },
    ],
  },
];

const CheckIcon = ({ included }) => (
  <span
    style={{
      flexShrink: 0,
      width: 18,
      height: 18,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 10,
      fontWeight: 700,
      marginTop: 2,
      background: included ? "#eef2ff" : "#f1f3f7",
      color: included ? "#1a56f5" : "#b0b8c8",
    }}
  >
    {included ? "✓" : "–"}
  </span>
);

export default function CrewdexPricing() {
  return (
    <main className="font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased">
      <div
        className="pricing-page"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 50%, #eef2ff 100%)",
          fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
          padding: "72px 0 96px",
          color: "#0f172a",
        }}
      >
        {/* Google Font */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
          * { box-sizing: border-box; }
          .pricing-page .pricing-card { transition: transform 0.25s ease, box-shadow 0.25s ease; min-height: 1px; }
          .pricing-page .pricing-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(15,23,42,0.08), 0 4px 12px rgba(0,0,0,0.04) !important; }
          .pricing-btn { transition: all 0.2s ease; cursor: pointer; font-family: 'DM Sans', sans-serif; }
          .pricing-btn-outline:hover { background: #f1f5f9 !important; border-color: #1e293b !important; color: #0f172a !important; }
          .pricing-btn-primary:hover { background: #1242d4 !important; box-shadow: 0 4px 14px rgba(26,86,245,0.35); }
          .toggle-slider { position:relative; width:48px; height:26px; background:#cbd5e1; border-radius:100px; cursor:pointer; transition:background 0.25s; display:inline-block; flex-shrink:0; }
          .toggle-slider::after { content:''; position:absolute; width:20px; height:20px; left:3px; top:3px; background:white; border-radius:50%; transition:transform 0.25s; box-shadow:0 2px 4px rgba(0,0,0,0.2); }
          .toggle-on { background: #1a56f5 !important; }
          .toggle-on::after { transform: translateX(22px); }
        `}</style>

        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enterprise: full-width horizontal card */}
          {(() => {
            const plan = plans.find((p) => p.isEnterprise);
            if (!plan) return null;
            return (
              <div className="max-w-[1800px] mx-auto mb-16">
                <div
                  className="pricing-card rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col"
                  style={{
                    boxShadow: "0 4px 20px rgba(15,23,42,0.06), 0 1px 3px rgba(0,0,0,0.04)",
                    padding: "32px 40px 32px",
                  }}
                >
                  {/* Top row: icon, name, desc, price, setup, CTAs - horizontal */}
                  <div className="flex flex-wrap items-start gap-8 mb-6 pb-6 border-b border-slate-200">
                    <div
                      className="rounded-xl flex items-center justify-center shrink-0"
                      style={{ fontSize: 28, width: 52, height: 52, background: "#f1f5f9" }}
                    >
                      {plan.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold tracking-widest uppercase text-slate-500 font-mono mb-1">{plan.name}</div>
                      <p className="text-slate-600 text-base leading-snug mb-3">{plan.desc}</p>
                      <div className="flex flex-wrap items-center gap-6">
                        <div className="text-2xl font-semibold text-slate-900">Custom</div>
                        <div className="text-sm text-slate-500 font-mono">One-time setup: <span className="font-semibold text-slate-800">Custom quote</span></div>
                      </div>
                    </div>
                    <div className="shrink-0">
                      <Link
                        to="/contact"
                        className="pricing-btn inline-block py-3.5 px-6 rounded-xl text-center text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border-0 whitespace-nowrap"
                      >
                        Contact Sales
                      </Link>
                    </div>
                  </div>

                  {/* Modules in horizontal columns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Module 0: Crew & Fleet */}
                    {plan.modules[0] && (
                      <div>
                        <div className="text-[10px] font-bold tracking-wider uppercase rounded-md py-1.5 px-2.5 mb-2 font-mono border-l-2 border-slate-800 text-slate-600 bg-slate-100 w-fit">{plan.modules[0].label}</div>
                        <div className="space-y-1.5">
                          {plan.modules[0].items.map((item, j) => (
                            <div key={j} className="flex gap-2.5 items-start text-sm text-slate-600 leading-snug">
                              <CheckIcon included={true} />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {/* Module 1: Payroll Suite */}
                    {plan.modules[1] && (
                      <div>
                        <div className="text-[10px] font-bold tracking-wider uppercase rounded-md py-1.5 px-2.5 mb-2 font-mono border-l-2 border-slate-800 text-slate-600 bg-slate-100 w-fit">{plan.modules[1].label}</div>
                        <div className="space-y-1.5">
                          {plan.modules[1].items.map((item, j) => (
                            <div key={j} className="flex gap-2.5 items-start text-sm text-slate-600 leading-snug">
                              <CheckIcon included={true} />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {/* Modules 2 & 3: Procurement & Inventory, PMS & MOMS */}
                    {plan.modules.slice(2).map((mod, i) => (
                      <div key={i}>
                        <div className="text-[10px] font-bold tracking-wider uppercase rounded-md py-1.5 px-2.5 mb-2 font-mono border-l-2 border-slate-800 text-slate-600 bg-slate-100 w-fit">{mod.label}</div>
                        <div className="space-y-1.5">
                          {mod.items.map((item, j) => (
                            <div key={j} className="flex gap-2.5 items-start text-sm text-slate-600 leading-snug">
                              <CheckIcon included={true} />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </div>
    </main>
  );
}
