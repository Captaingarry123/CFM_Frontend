import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";

const plans = [
  {
    id: "starter",
    icon: "🌱",
    name: "Starter",
    desc: "Perfect for small manning agents just getting started.",
    monthly: 399,
    annual: 319,
    setup: "2,500",
    crew: "100 Crew",
    vessels: "5 Vessels",
    featured: false,
    features: [
      { label: "100 Crew storage profiles", included: true },
      { label: "5 Vessels fleet management", included: true },
      { label: "Document upload & storage", included: true },
      { label: "Document expiry alerts", included: true },
      { label: "Basic crew scheduling", included: true },
      { label: "Crew self-service portal", included: true },
      { label: "Email support", included: true },
      { label: "Procurement Marketplace", included: false },
      { label: "Inventory Management", included: false },
      { label: "Country-wise Payroll", included: false },
      { label: "PMS / MOMS", included: false },
    ],
  },
  {
    id: "basic",
    icon: "⚡",
    name: "Basic",
    desc: "For growing fleets ready to streamline procurement.",
    monthly: 799,
    annual: 639,
    setup: "4,500",
    crew: "250 Crew",
    vessels: "15 Vessels",
    featured: false,
    features: [
      { label: "250 Crew storage profiles", included: true },
      { label: "15 Vessels fleet management", included: true },
      { label: "Document upload & storage", included: true },
      { label: "Document expiry alerts", included: true },
      { label: "Advanced crew scheduling", included: true },
      { label: "Crew self-service portal", included: true },
      { label: "Priority email support", included: true },
      { label: "Procurement Marketplace — browse & buy from approved suppliers", included: true },
      { label: "Inventory Management", included: false },
      { label: "Country-wise Payroll", included: false },
      { label: "PMS / MOMS", included: false },
    ],
  },
  {
    id: "professional",
    icon: "🚢",
    name: "Professional",
    desc: "Full operations platform for serious fleet operators.",
    monthly: 1500,
    annual: 1199,
    setup: "7,500",
    crew: "500 Crew",
    vessels: "50 Vessels",
    featured: true,
    features: [
      { label: "500 Crew storage profiles", included: true },
      { label: "50 Vessels fleet management", included: true },
      { label: "Document upload & storage", included: true },
      { label: "Document expiry alerts", included: true },
      { label: "Advanced crew scheduling & visual planner", included: true },
      { label: "Crew self-service portal", included: true },
      { label: "Dedicated account manager", included: true },
      { label: "Procurement Marketplace — browse & buy from approved suppliers", included: true },
      { label: "Inventory Management — spares, consumables & bonded stores", included: true },
      { label: "Standard Payroll module", included: true },
      { label: "PMS — Planned Maintenance System", included: true },
    ],
  },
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
  const [annual, setAnnual] = useState(false);
  const [loadingPlanId, setLoadingPlanId] = useState(null);
  const [error, setError] = useState("");

  const handlePayNow = async (plan) => {
    try {
      setError("");
      setLoadingPlanId(plan.id);

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setError("Unable to load payment gateway. Please try again.");
        setLoadingPlanId(null);
        return;
      }

      const billingCycle = annual ? "annual" : "monthly";
      const recurringAmount = annual ? plan.annual * 12 : plan.monthly;
      const setupFee = parseInt(plan.setup.replace(/,/g, "")) || 0;
      const totalAmount = recurringAmount + setupFee;

      if (!totalAmount) {
        setError("Pricing for this plan is not available. Please contact sales.");
        setLoadingPlanId(null);
        return;
      }

      const orderResponse = await api.post("/payment/order", {
        amount: totalAmount,
        currency: "USD",
        notes: {
          planId: plan.id,
          planName: plan.name,
          billingCycle,
          setupFee: plan.setup,
          source: "pricing_page",
        },
      });

      const { order } = orderResponse.data || {};
      if (!order || !order.id) {
        setError("Unable to create payment order. Please try again.");
        setLoadingPlanId(null);
        return;
      }

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || "",
        amount: order.amount,
        currency: order.currency,
        name: "Crewdex",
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

            if (!verifyRes.data?.isValid) {
              setError("Payment could not be verified. Please contact support.");
            }
          } catch (err) {
            console.error("Payment verification error:", err);
            setError("Something went wrong while verifying payment. Please try again.");
          } finally {
            setLoadingPlanId(null);
          }
        },
        theme: {
          color: "#1d4ed8",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function () {
        setError("Payment failed or was cancelled. Please try again.");
        setLoadingPlanId(null);
      });
      rzp.open();
    } catch (err) {
      console.error("Error during payment process:", err);
      setError("Something went wrong while starting payment. Please try again.");
      setLoadingPlanId(null);
    }
  };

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
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div
            style={{
              display: "inline-block",
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#1a56f5",
              background: "rgba(26,86,245,0.08)",
              padding: "6px 18px",
              borderRadius: 100,
              marginBottom: 24,
              border: "1px solid rgba(26,86,245,0.2)",
            }}
          >
            CrewDex Portal — Pricing
          </div>
          <h1
            style={{
              fontSize: "clamp(28px, 4.5vw, 44px)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.2,
              marginBottom: 16,
              color: "#0f172a",
            }}
          >
            Simple, transparent pricing<br />for every fleet size
          </h1>
          <p style={{ fontSize: 16, color: "#475569", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Manage your crew and fleet with confidence. One-time setup, then pay monthly or annually.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-white/80 border border-slate-200/80 shadow-sm" style={{ fontSize: 14, fontWeight: 600, color: "#475569" }}>
            <span
              className={`cursor-pointer ${!annual ? "text-slate-900" : ""}`}
              onClick={() => setAnnual(false)}
            >
              Monthly
            </span>
            <span
              className={`toggle-slider ${annual ? "toggle-on" : ""}`}
              onClick={() => setAnnual(!annual)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setAnnual(!annual)}
              aria-label={annual ? "Switch to monthly" : "Switch to annual"}
            />
            <span
              className={`cursor-pointer ${annual ? "text-slate-900" : ""}`}
              onClick={() => setAnnual(true)}
            >
              Annual{" "}
              <span style={{ fontSize: 11, fontWeight: 700, color: "#15803d", background: "#dcfce7", padding: "3px 10px", borderRadius: 100 }}>
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Top row: 3 cards (Starter, Basic, Professional) */}
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 md:mb-8 items-stretch">
          {plans.filter((p) => !p.isEnterprise).map((plan) => (
            <div
              key={plan.id}
              className="pricing-card flex flex-col rounded-2xl border bg-white relative overflow-hidden"
              style={{
                borderColor: plan.featured ? "#1a56f5" : "#e2e8f0",
                padding: "36px 28px 28px",
                boxShadow: plan.featured ? "0 12px 40px rgba(26,86,245,0.12), 0 2px 8px rgba(0,0,0,0.04)" : "0 4px 20px rgba(15,23,42,0.06), 0 1px 3px rgba(0,0,0,0.04)",
              }}
            >
              {/* Popular badge */}
              {plan.featured && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 -top-px"
                  style={{
                    background: "linear-gradient(135deg, #1a56f5 0%, #1242d4 100%)",
                    color: "white",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "6px 18px",
                    borderRadius: "0 0 12px 12px",
                    whiteSpace: "nowrap",
                    boxShadow: "0 2px 8px rgba(26,86,245,0.3)",
                  }}
                >
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div
                className="rounded-xl flex items-center justify-center shrink-0"
                style={{
                  fontSize: 24,
                  marginBottom: 16,
                  width: 44,
                  height: 44,
                  background: plan.featured ? "rgba(26,86,245,0.1)" : "#f1f5f9",
                }}
              >
                {plan.icon}
              </div>

              {/* Name */}
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: plan.featured ? "#1a56f5" : "#64748b",
                  marginBottom: 8,
                }}
              >
                {plan.name}
              </div>

              {/* Desc */}
              <p className="text-slate-600 text-sm leading-relaxed mb-6 min-h-[2.8rem]" style={{ color: "#475569" }}>
                {plan.desc}
              </p>

              {/* Price */}
              <div className="mb-1">
                {plan.isEnterprise ? (
                  <div className="text-2xl font-semibold tracking-tight text-slate-900">
                    Custom
                  </div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-medium text-slate-500">$</span>
                    <span className="text-3xl font-bold tracking-tight text-slate-900">
                      {annual ? plan.annual.toLocaleString() : plan.monthly.toLocaleString()}
                    </span>
                    <span className="text-sm text-slate-400">/mo</span>
                  </div>
                )}
              </div>

              {/* Setup fee */}
              <div
                className="rounded-lg py-2.5 px-3 mb-6 font-mono text-xs"
                style={{ color: "#64748b", background: "#f8fafc", border: "1px solid #e2e8f0" }}
              >
                One-time setup: <span className="font-semibold text-slate-800">{plan.setup === "Custom" ? "Custom quote" : `$${plan.setup}`}</span>
              </div>

              <div className="h-px bg-slate-200 mb-5" />

              {/* Features */}
              <ul className="list-none p-0 m-0 flex-1 mb-6 space-y-1.5">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-snug" style={{ color: f.included ? "#475569" : "#94a3b8" }}>
                    <CheckIcon included={f.included} />
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handlePayNow(plan)}
                disabled={loadingPlanId === plan.id}
                className={`pricing-btn w-full py-3.5 rounded-xl text-sm font-semibold tracking-wide ${plan.featured
                  ? "pricing-btn-primary text-white bg-[#1a56f5] border-0"
                  : "pricing-btn-outline border-2 border-slate-200 text-slate-800 bg-transparent"
                  } ${loadingPlanId === plan.id ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                {loadingPlanId === plan.id ? "Processing..." : "Pay Now"}
              </button>
            </div>
          ))}
        </div>

        {error && (
          <div className="max-w-3xl mx-auto mb-6 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Enterprise: full-width horizontal card below */}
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

        {/* Footer CTA */}
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm text-slate-500 leading-relaxed mb-4">
            All plans include SSL security, automatic backups &amp; GDPR compliance.
          </p>
          <p className="text-slate-600">
            <Link to="/contact" className="font-semibold text-[#1a56f5] hover:text-[#1242d4] hover:underline underline-offset-2">
              Talk to our team
            </Link>
            {" "}&#8212; we&apos;re happy to find the right plan for your operation.
          </p>
        </div>
        </div>
      </div>
    </main>
  );
}
