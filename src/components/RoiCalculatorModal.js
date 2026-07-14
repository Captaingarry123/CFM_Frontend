import React, { useMemo, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Wallet, X } from 'lucide-react';

function fmt(n, decimals) {
  if (!Number.isFinite(n)) return '—';
  const d = decimals !== undefined ? decimals : 0;
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  })}`;
}

function fmtNum(n, suffix) {
  const abs = Math.abs(n);
  const isInt = Math.abs(abs - Math.round(abs)) < 1e-9;
  const maxFractionDigits = 1;
  const minFractionDigits = isInt ? 0 : 1;
  return `${n.toLocaleString('en-US', {
    minimumFractionDigits: minFractionDigits,
    maximumFractionDigits: maxFractionDigits,
  })} ${suffix}`;
}

function fmtPct(n) {
  return `${n.toFixed(1)}%`;
}

function resultToneClass(positive, warning) {
  if (positive) return 'roi-v2-result positive';
  if (warning) return 'roi-v2-result warning';
  return 'roi-v2-result';
}

/**
 * Admin ROI calculator — same logic as standalone DexCentral-roi-calculator.html
 */
export default function RoiCalculatorModal({ open, onClose, sidebarOpen = true }) {
  const [numStaff, setNumStaff] = React.useState(15);
  const [hourlyCost, setHourlyCost] = React.useState(60);
  const [hoursPerWeek, setHoursPerWeek] = React.useState(8);
  const [reductionPct, setReductionPct] = React.useState(60);
  const [onboardHrs, setOnboardHrs] = React.useState(4);
  const [subscription, setSubscription] = React.useState(30000);
  const [setupCost, setSetupCost] = React.useState(10000);
  const [prodValue, setProdValue] = React.useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const derived = useMemo(() => {
    const nStaff = numStaff || 0;
    const hrCost = hourlyCost || 0;
    const hpw = hoursPerWeek || 0;
    const red = (reductionPct || 0) / 100;
    const obHrs = onboardHrs || 0;
    const sub = subscription || 0;
    const setup = setupCost || 0;
    const prod = prodValue || 0;

    const annualHrsPerStaff = hpw * 52;
    const annualHrsSavedPerStaff = annualHrsPerStaff * red;
    const totalAnnualHrsSaved = annualHrsSavedPerStaff * nStaff;
    const annualLaborSavings = totalAnnualHrsSaved * hrCost + prod;
    const onboardCost = obHrs * hrCost * nStaff;
    const totalOneTimeCosts = setup + sub + onboardCost;
    const firstYearNet = annualLaborSavings - totalOneTimeCosts;
    const ongoingAnnualNet = annualLaborSavings - sub;

    // Screenshot-matching assumptions:
    // - Payback & ROI year-1 denominators use (setup + subscription) — onboarding is treated as part of year-1 savings.
    const setupPlusSub = setup + sub;

    const paybackMonths =
      setupPlusSub > 0 && annualLaborSavings > 0
        ? setupPlusSub / (annualLaborSavings / 12)
        : 0;
    const roiFirstYear = setupPlusSub > 0 ? (firstYearNet / setupPlusSub) * 100 : 0;
    const roiOngoing = sub > 0 ? (ongoingAnnualNet / sub) * 100 : 0;

    return {
      annualHrsPerStaff,
      annualHrsSavedPerStaff,
      totalAnnualHrsSaved,
      annualLaborSavings,
      onboardCost,
      totalOneTimeCosts,
      firstYearNet,
      ongoingAnnualNet,
      paybackMonths,
      roiFirstYear,
      roiOngoing,
    };
  }, [
    numStaff,
    hourlyCost,
    hoursPerWeek,
    reductionPct,
    onboardHrs,
    subscription,
    setupCost,
    prodValue,
  ]);

  if (!open) return null;

  const {
    annualHrsPerStaff,
    annualHrsSavedPerStaff,
    totalAnnualHrsSaved,
    annualLaborSavings,
    onboardCost,
    totalOneTimeCosts,
    firstYearNet,
    ongoingAnnualNet,
    paybackMonths,
    roiFirstYear,
    roiOngoing,
  } = derived;

  const paybackLabel =
    Number.isFinite(paybackMonths) && paybackMonths > 0
      ? `${paybackMonths.toFixed(1)} mo`
      : '—';
  const paybackBig =
    Number.isFinite(paybackMonths) && paybackMonths > 0
      ? `${paybackMonths.toFixed(1)} Months`
      : '—';
  const barPct = Math.min((paybackMonths / 12) * 100, 100);
  const paybackRight =
    Number.isFinite(paybackMonths) && paybackMonths > 0
      ? `${paybackMonths.toFixed(1)} / 12 mo`
      : '—';

  return (
    <div
      className={`fixed top-0 right-0 bottom-0 left-0 z-[1100] flex flex-col bg-slate-900/40 p-0 backdrop-blur-[2px] transition-all duration-300 ease-out ${
        sidebarOpen ? 'lg:left-64' : 'lg:left-16'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="roi-calc-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative m-0 flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-none bg-white shadow-none ring-0 max-h-[100dvh]">
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 px-4 py-4 sm:px-5 sm:py-4">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, #fff 0%, transparent 45%), radial-gradient(circle at 80% 80%, #34d399 0%, transparent 40%)',
            }}
          />
          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0 pr-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-200/90 mb-1">
                Admin
              </p>
              <h2
                id="roi-calc-title"
                className="text-lg sm:text-xl font-semibold text-white tracking-tight"
              >
                DexCentral Client ROI
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/85 mt-1 max-w-md leading-snug">
                Adjust inputs on the left — derived metrics and savings update live on the right.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
              aria-label="Close"
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="roi-v2-body flex-1 min-h-0">
          <div className="roi-v2-grid">
            {/* Left: inputs */}
            <div className="roi-v2-stack">
              <div className="roi-v2-col-title">
                <Users className="h-3.5 w-3.5" aria-hidden />
                Inputs
              </div>

              <div className="roi-v2-panel">
                <div className="roi-v2-panel-head">
                  <div className="roi-v2-panel-icon" aria-hidden>
                    <Users className="h-[18px] w-[18px]" strokeWidth={2} />
                  </div>
                  <div className="roi-v2-panel-head-text">
                    <h3>Workforce</h3>
                    <p>Staffing, time on target tasks, and expected efficiency gain</p>
                  </div>
                </div>
                <div className="roi-v2-inputs">
                  <div className="roi-v2-field">
                    <label htmlFor="roi-numStaff">Number of ops staff</label>
                    <input
                      id="roi-numStaff"
                      type="number"
                      min={0}
                      value={numStaff}
                      onChange={(e) => setNumStaff(parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div className="roi-v2-field">
                    <label htmlFor="roi-hourlyCost">Avg fully-burdened hourly cost</label>
                    <div className="roi-v2-input-wrap has-prefix">
                      <span className="roi-v2-prefix">$</span>
                      <input
                        id="roi-hourlyCost"
                        type="number"
                        min={0}
                        step={0.01}
                        value={hourlyCost}
                        onChange={(e) => setHourlyCost(parseFloat(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                  <div className="roi-v2-field">
                    <label htmlFor="roi-hoursPerWeek">Hours / week on target tasks</label>
                    <div className="roi-v2-input-wrap has-suffix">
                      <input
                        id="roi-hoursPerWeek"
                        type="number"
                        min={0}
                        step={0.5}
                        value={hoursPerWeek}
                        onChange={(e) => setHoursPerWeek(parseFloat(e.target.value) || 0)}
                      />
                      <span className="roi-v2-suffix">hrs</span>
                    </div>
                  </div>
                  <div className="roi-v2-field">
                    <label htmlFor="roi-reductionPct">Reduction after DexCentral</label>
                    <div className="roi-v2-input-wrap has-suffix">
                      <input
                        id="roi-reductionPct"
                        type="number"
                        min={0}
                        max={100}
                        value={reductionPct}
                        onChange={(e) => setReductionPct(parseFloat(e.target.value) || 0)}
                      />
                      <span className="roi-v2-suffix">%</span>
                    </div>
                  </div>
                  <div className="roi-v2-field full">
                    <label htmlFor="roi-onboardHrs">Onboarding / training (one-time, per staff)</label>
                    <div className="roi-v2-input-wrap has-suffix">
                      <input
                        id="roi-onboardHrs"
                        type="number"
                        min={0}
                        value={onboardHrs}
                        onChange={(e) => setOnboardHrs(parseFloat(e.target.value) || 0)}
                      />
                      <span className="roi-v2-suffix">hrs</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="roi-v2-panel">
                <div className="roi-v2-panel-head">
                  <div className="roi-v2-panel-icon roi-v2-panel-icon--cost" aria-hidden>
                    <Wallet className="h-[18px] w-[18px]" strokeWidth={2} />
                  </div>
                  <div className="roi-v2-panel-head-text">
                    <h3>Costs</h3>
                    <p>Subscription, setup, and optional productivity uplift</p>
                  </div>
                </div>
                <div className="roi-v2-inputs">
                  <div className="roi-v2-field">
                    <label htmlFor="roi-subscription">DexCentral subscription / year</label>
                    <div className="roi-v2-input-wrap has-prefix">
                      <span className="roi-v2-prefix">$</span>
                      <input
                        id="roi-subscription"
                        type="number"
                        min={0}
                        value={subscription}
                        onChange={(e) => setSubscription(parseFloat(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                  <div className="roi-v2-field">
                    <label htmlFor="roi-setupCost">One-time implementation</label>
                    <div className="roi-v2-input-wrap has-prefix">
                      <span className="roi-v2-prefix">$</span>
                      <input
                        id="roi-setupCost"
                        type="number"
                        min={0}
                        value={setupCost}
                        onChange={(e) => setSetupCost(parseFloat(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                  <div className="roi-v2-field full">
                    <label htmlFor="roi-prodValue">Extra annual productivity value (optional)</label>
                    <div className="roi-v2-input-wrap has-prefix">
                      <span className="roi-v2-prefix">$</span>
                      <input
                        id="roi-prodValue"
                        type="number"
                        min={0}
                        value={prodValue}
                        onChange={(e) => setProdValue(parseFloat(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: outcomes */}
            <div className="roi-v2-stack">
              <div className="roi-v2-col-title">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden />
                Outcomes
              </div>

              <div className="roi-v2-panel">
                <div className="roi-v2-panel-head">
                  <div className="roi-v2-panel-icon" aria-hidden>
                    <BarChart3 className="h-[18px] w-[18px]" strokeWidth={2} />
                  </div>
                  <div className="roi-v2-panel-head-text">
                    <h3>Derived metrics</h3>
                    <p>Hours and onboarding cost implied by your inputs</p>
                  </div>
                </div>
                <div className="roi-v2-derived">
                  <div className="roi-v2-stat">
                    <div className="roi-v2-stat-label">Annual target hrs / staff</div>
                    <div className="roi-v2-stat-value">{fmtNum(annualHrsPerStaff, 'hrs')}</div>
                  </div>
                  <div className="roi-v2-stat">
                    <div className="roi-v2-stat-label">Annual hrs saved / staff</div>
                    <div className="roi-v2-stat-value">{fmtNum(annualHrsSavedPerStaff, 'hrs')}</div>
                  </div>
                  <div className="roi-v2-stat">
                    <div className="roi-v2-stat-label">Total annual hrs saved</div>
                    <div className="roi-v2-stat-value">{fmtNum(totalAnnualHrsSaved, 'hrs')}</div>
                  </div>
                  <div className="roi-v2-stat">
                    <div className="roi-v2-stat-label">Onboarding cost</div>
                    <div className="roi-v2-stat-value">{fmt(onboardCost)}</div>
                  </div>
                </div>
              </div>

              <div className="roi-v2-panel">
                <div className="roi-v2-panel-head">
                  <div className="roi-v2-panel-icon" aria-hidden>
                    <TrendingUp className="h-[18px] w-[18px]" strokeWidth={2} />
                  </div>
                  <div className="roi-v2-panel-head-text">
                    <h3>Results</h3>
                    <p>Savings, payback, and ROI</p>
                  </div>
                </div>

                <div className="roi-v2-results-top">
                  <div className="roi-v2-result positive">
                    <div className="roi-v2-result-label">Annual labor savings</div>
                    <div className="roi-v2-result-value">{fmt(annualLaborSavings)}</div>
                    <div className="roi-v2-result-sub">From reduced ops hours</div>
                  </div>
                  <div className="roi-v2-result warning">
                    <div className="roi-v2-result-label">Total first-year cash out</div>
                    <div className="roi-v2-result-value">{fmt(totalOneTimeCosts)}</div>
                    <div className="roi-v2-result-sub">Setup + subscription + onboarding</div>
                  </div>
                  <div className={resultToneClass(firstYearNet > 0, firstYearNet < 0)}>
                    <div className="roi-v2-result-label">First-year net</div>
                    <div className="roi-v2-result-value">{fmt(firstYearNet)}</div>
                    <div className="roi-v2-result-sub">After year-one costs</div>
                  </div>
                  <div className={resultToneClass(ongoingAnnualNet > 0, ongoingAnnualNet < 0)}>
                    <div className="roi-v2-result-label">Ongoing annual net</div>
                    <div className="roi-v2-result-value">{fmt(ongoingAnnualNet)}</div>
                    <div className="roi-v2-result-sub">Year 2+ (subscription only)</div>
                  </div>
                </div>

                <div className="roi-v2-results-bottom">
                  <div className="roi-v2-result">
                    <div className="roi-v2-result-label">Payback period</div>
                    <div className="roi-v2-result-value">{paybackLabel}</div>
                    <div className="roi-v2-result-sub">Simplified estimate</div>
                  </div>
                  <div className={resultToneClass(roiFirstYear > 0, roiFirstYear < 0)}>
                    <div className="roi-v2-result-label">ROI — year 1</div>
                    <div className="roi-v2-result-value">{fmtPct(roiFirstYear)}</div>
                    <div className="roi-v2-result-sub">On total year-1 investment</div>
                  </div>
                  <div className={resultToneClass(roiOngoing > 0, roiOngoing < 0)}>
                    <div className="roi-v2-result-label">ROI — ongoing</div>
                    <div className="roi-v2-result-value">{fmtPct(roiOngoing)}</div>
                    <div className="roi-v2-result-sub">On annual subscription</div>
                  </div>
                </div>

                <div className="roi-v2-payback">
                  <div className="roi-v2-payback-label">
                    <span>Payback vs 12 months</span>
                    <span>{paybackRight}</span>
                  </div>
                  <div className="roi-v2-payback-track">
                    <div
                      className="roi-v2-payback-fill"
                      style={{
                        width: Number.isFinite(barPct) ? `${barPct}%` : '0%',
                      }}
                    />
                  </div>
                </div>

                <div className="roi-v2-keymetrics" aria-label="Key Metrics Summary">
                  <div className="roi-v2-keymetric roi-v2-keymetric--dark">
                    <div className="roi-v2-keymetric-label">Payback Period</div>
                    <div className="roi-v2-keymetric-value">{paybackBig}</div>
                  </div>
                  <div className="roi-v2-keymetric roi-v2-keymetric--net">
                    <div className="roi-v2-keymetric-label">Annual Net Savings (Yr 2+)</div>
                    <div className="roi-v2-keymetric-value">{fmt(ongoingAnnualNet)}</div>
                  </div>
                  <div className="roi-v2-keymetric roi-v2-keymetric--roi">
                    <div className="roi-v2-keymetric-label">Ongoing Annual ROI</div>
                    <div className="roi-v2-keymetric-value">{fmtPct(roiOngoing)}</div>
                  </div>
                </div>
              </div>

              <p className="roi-v2-footer">
                Estimates only — actual savings vary. For illustration and internal planning, not a
                financial guarantee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
